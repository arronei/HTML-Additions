# Reveal attribute: requirements and tests

Every testable requirement in the [Reveal Attribute
spec](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/), section by section, with the subtests that
check it.

It covers explicit "must" statements and the requirements the spec states as plain declaratives: definitions,
algorithm steps, the IDL, the events, the CSS, masked text fields, the `masked-character` property, how a revealed
field keeps its type, the accessibility mapping, and the notes and examples that follow from them.

The introduction, the default style sheet (non-normative), "For later", the alternate proposals, and the open issues
aren't rows.

The table follows the spec as of the change "masked text fields, masked-character, tab stop, console warning" (commit
fc29351, 2026-12-22).

Rows RV-80 to RV-101 are new with that change, and rows RV-2 to RV-4, RV-8 to RV-11, RV-16, RV-24, RV-28, RV-29, RV-31
to RV-34, RV-37, RV-48 to RV-50, RV-59, RV-67, RV-72, and RV-76 were rewritten for it. [What the spec change did to
the tests](#what-the-spec-change-did-to-the-tests) lists what changed.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js clicks for transient activation, keys, or the clipboard permission, run by
  `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 103 requirements.

- **74 covered**
- **23 partly** (manual only, or in part: the reveal button is drawn by the browser and no web-exposed or WebDriver
  API can press it or find it, and neither can one make the browser autofill, hide the page, or read the console,
  spelling marks, input methods, the password manager, form history, which glyph a masking character is, or what a
  screen reader is told)
- **0 gaps**
- **6 untestable** (an optional "may", a pseudo-element's existence that CSSOM doesn't define, a design claim,
  editorial integration, "may" for screen readers, and authoring advice)

The security and privacy considerations restate other rows and are counted as covered by them.

Before the first pass the tests had 35 subtests in 5 files, and none passed in stock Chromium. That pass left 131
subtests in 9 files and three manual tests. The spec change added masked.html and brought the suite to 160 subtests.

Now there are 194 subtests in 10 files and four manual tests with 20 Pass/Fail steps and 2 informational steps (a
"should" and a "may", with no Pass or Fail), and only the two no-regression guards in
[baseline-passes.json](baseline-passes.json) pass without the feature.

Subtest names are quoted exactly; "…" shortens a long one. "(guard)" marks a subtest in baseline-passes.json.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| RV-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-content-attribute) | `reveal` is a boolean attribute: present with any value, such as `reveal="false"`, it applies. | idl.html: "reveal reflects the reveal content attribute", "revealed is true when the reveal attribute is \"false\", while a field with reveal is revealed by the same activation" | automated + testdriver | covered |
| RV-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-content-attribute) | It applies to `input` elements in the Password state, and in the Text, Search, Telephone, URL, and Email states, whatever the case of `type`; a missing or unknown `type` is the Text state. | idl.html: "revealed is true when the type attribute is \"PassWord\", …"; masked.html: "a … field with reveal is drawn masked" (5), "an input with reveal is a masked text field when its type attribute is missing, unknown, or in another case"; every subtest that reveals a value | automated + testdriver | covered |
| RV-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-content-attribute) | "On any other element, it does not apply and has no effect": the other `input` states, `textarea`, `div`. | idl.html: "revealed stays false when the type is number", "revealed stays false on inputs that are neither password nor text-like fields, while a password field is revealed by the same activation" (16 types, no events), "reveal and revealed are Web IDL attributes of HTMLInputElement only"; css.html: ":revealed matches only input elements whose revealed state is true" | automated + testdriver | covered |
| RV-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-content-attribute) | Opt-in: a password field without the attribute gets no button and no revealed state from this spec, and a text field without it is not masked. | idl.html: "revealed stays false without the reveal attribute", "revealed is false without the reveal attribute, while a field with reveal is revealed by the same activation"; rendering.html: "a password field without reveal is obscured and submits as before" (guard); masked.html: "a text field without reveal is not masked" (guard), "revealed stays false on a text field without reveal" | automated + testdriver | covered (a user agent's own button on a password field without the attribute is RV-87) |
| RV-5 | [#input-revealed-state](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#input-revealed-state) | Each `input` has a revealed state, initially false. | idl.html: "revealed is false at first", "a clone of a revealed field starts hidden"; examples.html: "the IDL example" | automated + testdriver | covered |
| RV-6 | [#input-revealed-state](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#input-revealed-state) | "While it is true, the user agent renders the element's value as plain text instead of obscuring it." | rendering.html: "while revealed, the value is rendered as plain text, and obscured again once hidden", "revealing one field leaves the others obscured" (a value of 40 `W` is laid out wider than 40 `i`, as `scrollWidth` shows; obscured, they are equal); manual/reveal-button-manual.html step 1 | testdriver + manual | covered |
| RV-7 | [#input-pending-reveal-event-task](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#input-pending-reveal-event-task) | Each `input` has its own pending reveal event task. | events.html: "reveal events are coalesced per element" | testdriver | covered |
| RV-8 | [#can-be-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#can-be-revealed) | Can be revealed: has a `reveal` attribute, or the user agent is rendering its own reveal button for it. | idl.html: "revealed stays false without the reveal attribute", "revealed is false without the reveal attribute, …"; masked.html: "revealed stays false on a text field without reveal" | testdriver | covered (the attribute; a field revealed through a user agent's own button is RV-87) |
| RV-9 | [#can-be-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#can-be-revealed) | Can be revealed: is an obscured field, that is, a password field or a masked text field. | idl.html: "revealed stays false when the type is number", "revealed stays false on inputs that are neither password nor text-like fields, …"; masked.html: "a masked … field can be revealed and hidden again" (5), "revealed stays false on a text field without reveal" | testdriver | covered |
| RV-10 | [#can-be-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#can-be-revealed) | Can be revealed: connected (shadow-including: a field in a connected shadow tree is connected). | idl.html: "revealed stays false when the field is not connected", "a field in a shadow tree can be revealed"; masked.html: "a masked text field that is disabled or not connected cannot be revealed, while another is revealed by the same activation" | testdriver | covered |
| RV-11 | [#can-be-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#can-be-revealed) | Can be revealed: not actually disabled (the `disabled` attribute or a disabled fieldset ancestor, but not inside its first legend). Read-only and empty fields aren't excluded. | idl.html: "revealed stays false when the field is disabled", "revealed is false when the field is disabled, …", "revealed is false inside a disabled fieldset, …", "… inside a disabled fieldset that is inside an enabled one, …", "revealed is true inside the first legend of a disabled fieldset, which is not actually disabled, …", "revealed is true when the field is read-only, …", "revealed is true when the value is empty, …", "revealed is true when the field has no form, …"; masked.html: "a masked text field that is disabled or not connected cannot be revealed, …" | testdriver | covered |
| RV-12 | [#can-be-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#can-be-revealed) | Can be revealed: the value wasn't filled in by autofill, or the user has edited it since (restated in #autofill). | manual/reveal-button-manual.html step 6; native demo look check "A password the browser filled in can’t be revealed until you edit it" | manual | partly: no web-exposed or WebDriver API makes the browser autofill |
| RV-13 | [#reveal-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-the-password) | Reveal step 1: return when the field cannot be revealed or is already revealed, with no events. | idl.html: "setting revealed to true on a revealed field fires no events", the "revealed is false …, while a field with reveal is revealed by the same activation" subtests and "revealed stays false on inputs that are neither password nor text-like fields, …" (no beforereveal) | testdriver | covered |
| RV-14 | [#reveal-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-the-password) | Reveal step 2: fire `beforereveal` (ToggleEvent, cancelable, `hidden`→`revealed`) synchronously, before the state changes. | events.html: "revealing fires a cancelable beforereveal, then reveal in a later task", "beforereveal fires before the revealed state changes, in both directions", "beforereveal and reveal are ToggleEvents fired at the input, neither bubbling nor composed", "beforereveal and reveal fired by the user agent are trusted" | testdriver | covered |
| RV-15 | [#reveal-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-the-password) | Reveal step 3: a canceled `beforereveal` stops the reveal, with no `reveal` event; an exception in a listener is not a cancel. | events.html: "canceling beforereveal keeps the password hidden and fires no reveal"; idl.html: "an onbeforereveal handler that returns false cancels revealing"; listener-exceptions.html: "a beforereveal listener that throws doesn't stop the password from showing" | testdriver | covered |
| RV-16 | [#reveal-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-the-password) | Reveal step 4: check again after `beforereveal`: a listener that removed `reveal`, disabled the field, or removed it stops the reveal, and so does one that changed the state of `type`, even to another kind of obscured field. | events.html: the four "a beforereveal listener that … stops the password from showing" subtests ("changes the type" sets a password field with `reveal` to `text`, which is still an obscured field, so only the type clause stops it); masked.html: "a beforereveal listener that changes a masked text field's type to another text-like state stops the value from showing", "… to password stops the value from showing" | testdriver | covered |
| RV-17 | [#reveal-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-the-password) | Reveal steps 5–6: set the state to true and queue a reveal event task. | idl.html: "setting revealed to true with transient activation reveals the password, and setting it to false hides it"; events.html: "revealing fires a cancelable beforereveal, then reveal in a later task" | testdriver | covered |
| RV-18 | [#hide-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hide-the-password) | Hide step 1: return when the state is false, with no events. | idl.html: "setting revealed to false on a hidden field fires no events" | testdriver | covered |
| RV-19 | [#hide-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hide-the-password) | Hide step 2: fire `beforereveal` (not cancelable, `revealed`→`hidden`) while the state is still true. | events.html: "hiding fires a beforereveal that cannot be canceled, then reveal", "beforereveal fires before the revealed state changes, in both directions"; hiding.html: the six "hiding when … fires beforereveal while the password still shows, then reveal" subtests (blur, focus elsewhere, value, reset, `requestSubmit()`, `submit()`), and the five "hiding when … fires beforereveal, then reveal" subtests (`reveal` removed, `type` changed, disabled, fieldset disabled, removed) | testdriver | covered |
| RV-20 | [#hide-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hide-the-password) | Hide steps 3–4: set the state to false even if `beforereveal` was canceled, and queue a reveal event task. | events.html: "hiding fires a beforereveal that cannot be canceled, then reveal" | testdriver | covered |
| RV-21 | [#hide-the-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hide-the-password) | Note, derived from firing an event: hiding happens even if a `beforereveal` listener throws. | listener-exceptions.html: "the password hides even when a beforereveal listener throws", "the password hides on blur even when a beforereveal listener throws" | testdriver | covered |
| RV-22 | [#queue-a-reveal-event-task](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#queue-a-reveal-event-task) | Coalescing: a pending task is replaced, keeping its old state, so changes in one task fire one `reveal` event, whose old and new states can be the same; once fired, the next change fires its own. | events.html: "changes in one task fire one reveal event", "revealing, hiding, and revealing again in one task fire one reveal event", "hiding and revealing again in one task fire one reveal event, revealed>revealed", "changes in separate tasks fire one reveal event each" | testdriver | covered |
| RV-23 | [#queue-a-reveal-event-task](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#queue-a-reveal-event-task) | `reveal` is fired in an element task (a later task, not a microtask), as a ToggleEvent with the old and new states. | events.html: "reveal fires in a task, not a microtask", "revealing fires a cancelable beforereveal, then reveal in a later task", "beforereveal and reveal are ToggleEvents fired at the input, neither bubbling nor composed" | testdriver | covered |
| RV-24 | [#reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#reveal-button) | While the field has `reveal` and is an obscured field, the user agent renders a reveal button inside it, which shows the state. | manual/reveal-button-manual.html step 1; manual/masked-field-manual.html step 1; native demo look checks "The field has a button that shows and hides the password" and "The recovery code shows as dots until you press its button, …"; css.html: "author rules with ::reveal style the reveal button, as seen by getComputedStyle()" (the button exists to be styled); masked.html: the tab stop subtests (RV-28) | manual | partly: the button is part of the user agent's rendering, with no web-exposed or WebDriver API to find it |
| RV-25 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | Activating the button hides a revealed password, and reveals a hidden one (with the events). | manual/reveal-button-manual.html step 1; native demo look check | manual | partly: testdriver can't point at the button |
| RV-26 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | The button "must not be activatable" while the field cannot be revealed. | manual/reveal-button-manual.html steps 4 (disabled) and 6 (autofill) | manual | partly: as above |
| RV-27 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | The user agent may stop drawing the button while the field cannot be revealed, and while the value is empty. | — | — | untestable: optional ("may") |
| RV-28 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | While the field has `reveal`, and its button is rendered and can be activated, the button "must be a tab stop of its own", straight after the field: Tab in the field moves to the button, and Tab again moves on. | masked.html: "the reveal button of a field with reveal is a tab stop after the field", "the reveal button of a masked text field is a tab stop after the field", "a text field without reveal has no tab stop of its own, while a field with reveal has one"; manual/reveal-button-manual.html step 2; manual/masked-field-manual.html step 2; native demo look check "The button is a tab stop straight after the field, …" | testdriver + manual | covered (for the keys, see RV-102 and RV-103) |
| RV-29 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | Focusing the button doesn't move focus away from the element: `activeElement` is still the element, no `blur` fires, and the password stays as it is (also #hiding-again and #a11y). | masked.html: "pressing Tab in a field with reveal moves to its reveal button: activeElement is still the field, no blur fires, and the password stays as it is" (a revealed field and a hidden one); the three tab stop subtests of RV-28 (the value stays revealed); manual/reveal-button-manual.html step 2 | testdriver + manual | covered |
| RV-102 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | While the button has the focus, nothing is typed in the field: characters, Backspace, Delete, pasting, and input methods leave the value, and no `beforeinput` or `input` fires.<br><br>A paste command still fires `paste`, at the field.<br><br>Other keys do what they do on any button: Page Down scrolls the page, Ctrl+A selects the page and leaves the field's selection, and the arrow keys, Home, and End leave the caret.<br><br>Shift+Tab, `focus()`, or a press on the text goes back to the field's text, with no `focus` or `blur`, and its selection is where it was. | masked.html: "keys other than Space, Enter, and Tab don't edit the field while its reveal button has the focus, and the caret stays in place", "pasting while the reveal button has the focus fires a paste event at the field and inserts nothing", "Page Down on the focused reveal button scrolls the page, …", "Ctrl+A on the focused reveal button selects the page, not the field's text", "calling focus() on the field moves the focus from its reveal button to its text", "pressing the pointer on the field's text moves the focus from its reveal button to its text"; manual/reveal-button-manual.html step 2 (pasting) | testdriver + manual | partly: input methods, dropped text, and spelling suggestions are not tested |
| RV-103 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | Space and Enter press the focused button, and don't type in the field or submit its form. | masked.html: "keys other than Space, Enter, and Tab don't edit the field while its reveal button has the focus, and the caret stays in place", "Enter on the focused reveal button presses it and does not submit the form" | testdriver | covered |
| RV-30 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | Note: activating the button doesn't run the input activation behavior or fire `click`, `input`, or `change` at the element. | manual/reveal-button-manual.html step 1 (the status line lists the events at the field) | manual | partly: as above |
| RV-31 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when the field can no longer be revealed: `reveal` removed (content or IDL attribute), disabled (also by a fieldset), removed from the document (also with its form, or moved), at once, with a `reveal` event. Changing back doesn't reveal again. | hiding.html: "the password hides when the reveal attribute is removed", "… when the field is disabled", "… when a fieldset around the field is disabled", "… when the field is removed from the document", the "the password hides at once when …, and reveal fires" subtests for each change, and the "hiding when … fires beforereveal, then reveal" subtests (`reveal` removed, disabled, fieldset disabled, removed); masked.html: "a revealed masked text field hides when the reveal attribute is removed", "… when the field is disabled", "… when the type changes to a state that is not obscured" | testdriver | covered |
| RV-32 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Changes that keep the field revealable and its `type` in the same state don't hide it: other attributes, a new `reveal` value, `type="PASSWORD"`, and on a masked text field `type="TEXT"`, an unknown `type`, or no `type`. | hiding.html: "changes that keep the field revealable, such as other attributes or a new reveal value, leave it revealed", "setting the type attribute to \"PASSWORD\", the Password state in another case, leaves the password revealed"; masked.html: "a type attribute that keeps a masked text field in the Text state leaves it revealed" | testdriver | covered (derived: nothing else runs hide the password) |
| RV-33 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when focus leaves the field: the field is in the old focus chain and not in the new one (blur, focus elsewhere, also in a shadow tree). Focus that stays, or that moves between other elements, doesn't hide. | hiding.html: "the password hides when focus moves to another field", "… when the field is blurred", "the password hides when focus leaves a field in a shadow tree", "a revealed field that doesn't have focus stays revealed while focus moves between other elements" (fields of its own form), "focusing the revealed field and selecting its text leaves it revealed"; events.html: "hiding the password again fires the events too"; masked.html: "a revealed masked text field hides when focus leaves the field" | testdriver | covered |
| RV-34 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | "Focus moving to its own reveal button does not count." | masked.html: "pressing Tab in a field with reveal moves to its reveal button: …", "the reveal button of a field with reveal is a tab stop after the field" (the second Tab, which leaves the field, hides), "the reveal button of a masked text field is a tab stop after the field"; manual/reveal-button-manual.html step 2 | testdriver + manual | covered |
| RV-35 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when the form owner is submitted, at the point where `submit` fires or would fire: before `submit` listeners, even when canceled, and with `submit()`, before `formdata`; only the submitted form's fields, also through `form=`; not when submission stops earlier (validation). | hiding.html: "the password hides when the form is submitted, even when the submit event is canceled", "the password hides before submit listeners run", "when the form is submitted, beforereveal fires before submit", "when submit() skips the submit event, the password hides before formdata listeners run", "submitting a form hides its fields, also those associated by the form attribute, and no others", "a form that fails validation before the submit event leaves the password revealed", and the "at once" and "beforereveal" subtests for `requestSubmit()` and `submit()`; examples.html: "the sign-up example hides the password on submission" | testdriver | covered |
| RV-36 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when the node document is hidden (update the visibility state with "hidden"); an event from script doesn't. | manual/reveal-button-manual.html step 5; native demo look check; hiding.html: "a visibilitychange event dispatched by script doesn't hide the password" | manual + testdriver | partly: WPT's testdriver has `test_driver.minimize_window()`, which would hide the page, but this repository's runner doesn't implement it, so hiding the page is manual here |
| RV-37 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when the value changes other than by the user editing it: script sets `value`, reset, `setRangeText()`, the `value` attribute of a field that isn't dirty. The user typing or deleting, and a `value` attribute that doesn't change the value, don't hide. | hiding.html: "the password hides when script sets the value", "the password hides when the form is reset", the "at once" and "beforereveal" subtests for them, "the password hides at once when the value attribute changes the value of a field the user hasn't edited, …", "… when setRangeText() changes the value, …", "the password stays revealed while the user types and deletes", "the value attribute of a field whose value was set by script leaves the password revealed"; masked.html: "a revealed masked text field hides when script sets the value" | testdriver | covered |
| RV-38 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | …or "the user agent's autofill feature fills the field". | manual/reveal-button-manual.html step 6 | manual | partly: no API makes the browser autofill |
| RV-39 | [#events](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#events) | The events fire for every change, also when the user agent hides the password again. | events.html: "hiding the password again fires the events too"; hiding.html: every "at once …, and reveal fires" and "beforereveal" subtest | testdriver | covered (from the button: manual, as above) |
| RV-40 | [#autofill](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#autofill) | A user agent "must not reveal a value that its autofill feature … filled in, until the user edits it", by the user or by script. | manual/reveal-button-manual.html step 6 (the button and a script click) | manual | partly: no API makes the browser autofill |
| RV-41 | [#autofill](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#autofill) | Once the user changes the value, by typing or deleting, the field can be revealed again. | manual/reveal-button-manual.html step 6 | manual | partly: as above |
| RV-42 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-idl-attributes) | `reveal` and `revealed` are Web IDL attributes of `HTMLInputElement` (enumerable, configurable, brand-checked), and of no other interface. | idl.html: "HTMLInputElement.prototype has reveal and revealed attributes", "reveal and revealed are Web IDL attributes of HTMLInputElement only" | automated | covered |
| RV-43 | [#dom-htmlinputelement-reveal](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-reveal) | `reveal` reflects the content attribute. | idl.html: "reveal reflects the reveal content attribute"; examples.html: "the IDL example" | automated | covered |
| RV-44 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-idl-attributes) | `reveal` has `[CEReactions]`. | idl.html: "setting reveal runs custom element reactions before it returns" | automated | covered |
| RV-45 | [#dom-globaleventhandlers-onbeforereveal](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-globaleventhandlers-onbeforereveal) | `onbeforereveal` and `onreveal` are the event handler IDL attributes in GlobalEventHandlers (so on HTML, SVG, and MathML elements, Document, and Window), with event handler content attributes (#changes-to-html), and a handler that returns false cancels. | idl.html: "onbeforereveal and onreveal are event handler IDL attributes on GlobalEventHandlers", "onbeforereveal and onreveal are on SVG and MathML elements too, through GlobalEventHandlers", "the onbeforereveal and onreveal content attributes are event handlers", "an onbeforereveal handler that returns false cancels revealing" | automated + testdriver | covered |
| RV-46 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | The `revealed` getter returns the revealed state. | every subtest that reads `revealed` | automated | covered |
| RV-47 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | Setter step 1: a false value (after conversion to boolean) hides the password. | idl.html: "setting revealed to true with transient activation reveals the password, and setting it to false hides it", "revealed converts the value it is set to to a boolean" | testdriver | covered |
| RV-48 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | Setter step 3: when the field has no `reveal` attribute, cannot be revealed, or the page has no transient activation, setting `revealed` to true does nothing on the page (the console warning is RV-88). | idl.html: "setting revealed to true does nothing without transient activation", "setting revealed to true does nothing once the click's transient activation was consumed" (sticky activation alone, after `window.open()` consumed the click's, doesn't reveal), "revealed stays false without the reveal attribute", and the "revealed is false …, while a field with reveal is revealed by the same activation" subtests; native demo checks "revealed is false at first, and setting it to true without user activation does nothing", "A refused revealed = true does nothing and doesn’t throw", and "Once the click’s user activation is used up, …" | automated + testdriver | covered |
| RV-49 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | Setter step 4: otherwise, reveal the password. The steps check activation and don't consume it. | idl.html: "setting revealed to true with transient activation reveals the password, …", "one activation can reveal two fields"; examples.html: "the \"Show password\" checkbox example" (a real click on a checkbox) | testdriver | covered |
| RV-50 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-idl-attributes) | Note: setting `revealed` never throws, also when the user agent refuses. | idl.html: "setting revealed doesn't throw, even when it does nothing"; every subtest that expects `revealed` to stay false sets it without a `try`; native demo check "A refused revealed = true does nothing and doesn’t throw" | testdriver | covered |
| RV-51 | [#example-idl](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-idl) | Example: `reveal` true, `revealed` false, and the feature detection `'revealed' in HTMLInputElement.prototype`. | examples.html: "the IDL example" | automated | covered |
| RV-52 | [#events](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#events) | Both events use ToggleEvent with the states "hidden" and "revealed"; neither bubbles; as fired by the user agent they are trusted and not composed, at the input. | events.html: "beforereveal and reveal are ToggleEvents fired at the input, neither bubbling nor composed", "beforereveal and reveal fired by the user agent are trusted", the `record()` checks in the original subtests | testdriver | covered |
| RV-53 | [#events](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#events) | They aren't `beforetoggle` and `toggle`; a field that is also a popover fires both kinds, each for its own change. | events.html: "revealing and hiding fire no beforetoggle or toggle, which belong to popovers", "revealing and hiding fire beforereveal and reveal, and no beforetoggle or toggle", "a password field that is also a popover fires toggle for the popover and reveal for the password" | testdriver | covered |
| RV-54 | [#events](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#events) | `beforereveal` is cancelable when revealing and not when hiding; `reveal` fires later, after the state changed, once for several changes. | same as the algorithm rows above | testdriver | covered |
| RV-55 | [#events](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#events) | Note: neither event, nor `revealed`, carries the value. | events.html: "beforereveal and reveal are ToggleEvents fired at the input, neither bubbling nor composed" (plain ToggleEvent, no other interface) | testdriver | covered |
| RV-56 | [#selectordef-reveal](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#selectordef-reveal) | `::reveal` is a part-like pseudo-element, valid in selectors, and user action pseudo-classes can follow it (as for `::file-selector-button`). | css.html: "::reveal and :revealed are supported selectors", "user action pseudo-classes can follow ::reveal", "the spec's CSS examples are valid style rules" | automated | covered |
| RV-57 | [#selectordef-reveal](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#selectordef-reveal) | `::reveal` represents the reveal button: properties that apply to a button apply to it. | css.html: "author rules with ::reveal style the reveal button, as seen by getComputedStyle()"; manual/reveal-button-manual.html step 7; native demo check and look check | automated + manual | covered |
| RV-58 | [#selectordef-reveal](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#selectordef-reveal) | `::reveal` "exists only while the element has one" (a reveal button). | — | — | untestable: CSSOM doesn't say what `getComputedStyle()` returns for a part-like pseudo-element that doesn't exist, and a style for it has nothing to paint (Ambiguity 6) |
| RV-59 | [#selectordef-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#selectordef-revealed) | `:revealed` matches an `input` whose revealed state is true, and nothing else: every kind of obscured field while its value shows (a password field, a masked text field, a password field revealed with a user agent's own button); author rules with it apply and follow the state. | css.html: ":revealed matches while the password shows", ":revealed matches only input elements whose revealed state is true", ":revealed stops matching when the user agent hides the password again", "author rules with :revealed apply while the password shows"; masked.html: ":revealed matches a revealed masked text field" | testdriver | covered (a user agent's own button: manual, RV-87) |
| RV-60 | [#the-revealed-pseudo-class](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-revealed-pseudo-class) | `:revealed` is shared with the Visually Hidden Content proposal; "the two sets of elements don't overlap". | css.html: ":revealed matches only input elements whose revealed state is true" includes a `hidden="until-focus"` element that isn't revealed | automated | untestable as a whole: a design claim; this proposal's side is the row above |
| RV-61 | [#example-reveal-pseudo-element](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-reveal-pseudo-element) | Examples: `input::reveal { … }` and `input:revealed { … }` are valid rules that style the button and the shown password. | css.html: "the spec's CSS examples are valid style rules"; native demo look check "The button looks like the spec’s example, …" | automated + manual | covered |
| RV-62 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | The `type` attribute and IDL attribute don't change, and `[type=password]` still matches. | type.html: "the type IDL attribute stays \"password\"", "the type content attribute stays \"password\"" | testdriver | covered |
| RV-63 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | "Only its rendering changes": the value, the selection, and the DOM (no attribute such as `spellcheck` or `autocapitalize`) stay as they are. | type.html: "revealing keeps the value and selection", "revealing changes no attribute and nothing else in the DOM" | testdriver | covered |
| RV-64 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | Autofill and password managers treat the field as a password field, `autocomplete` tokens keep their meaning, and the user agent still offers to save the password on submission. | manual/password-field-manual.html step 4; native demo look check "Submitting a revealed password still offers to save it" | manual | partly: no API observes the password manager |
| RV-65 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | Spelling and grammar checking stay off, whatever `spellcheck` says; the value isn't sent to a spelling service. | manual/password-field-manual.html step 1; native demo look check | manual | partly: spelling markers aren't web-exposed; what is sent to a service isn't observable at all |
| RV-66 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | Automatic capitalization, autocorrection, and predictive text stay off; input methods keep their password behavior. | manual/password-field-manual.html step 3 | manual | partly: needs an on-screen keyboard or input method |
| RV-67 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | Copying and cutting stay as they are for password fields, "while the value shows too". | type-clipboard.https.html: "copying a revealed password puts on the clipboard what copying it hidden does", "cutting a revealed password or a masked text field does what cutting a hidden password does" (in a `.https` file, because the clipboard API they read with needs a secure context); manual/password-field-manual.html step 2 (keyboard copy and cut) | testdriver (clipboard permission) + manual | covered |
| RV-68 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | The value isn't saved in form history or restored in session history. | manual/password-field-manual.html step 4 (form history) | manual | partly: form history isn't web-exposed; session history restore can't see a revealed field, because the password hides when the page is hidden |
| RV-69 | [#not-a-text-field](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#not-a-text-field) | A revealed field submits as a password field. | type.html: "a revealed field submits like any password field" | testdriver | covered |
| RV-70 | [#changes-to-html](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#changes-to-html) | The integration steps (content attribute and IDL lists, the attribute index, the events index, pseudo-classes). | — | — | untestable: editorial; the behavior they carry is in the rows above |
| RV-71 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | The button is exposed as a toggle button, a child of the field, with a localized name such as "Show password" and a pressed state that follows the revealed state. | manual/assistive-technology-manual.html step 1; native demo look check | manual | partly: the button isn't an element, so testdriver's role and label commands can't reach it |
| RV-72 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | It "must be operable with the keyboard": on a field with `reveal` it is a tab stop of its own, straight after the field; focusing the button doesn't hide the password. | the tab stop rows, RV-28 and RV-29; pressing the focused button from the keyboard: manual/reveal-button-manual.html step 2, manual/masked-field-manual.html step 2 | testdriver + manual | partly: the tab stop and the keys are automated (RV-28, RV-29, RV-102, RV-103); a person's check with the real button is manual |
| RV-73 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | The user agent "should" make assistive technologies announce a change of the state, also when it didn't come from the button. | manual/assistive-technology-manual.html step 2 (informational: no Pass or Fail) | manual | partly: a "should", and announcements need a screen reader |
| RV-74 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | While the value shows, assistive technologies may read it; it isn't read later, because it hides on blur. | manual/assistive-technology-manual.html step 3 (informational: no Pass or Fail) | manual | untestable automatically: "may", and needs a screen reader |
| RV-75 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | The button must be large enough to press; authors must not make it invisible or too small; authors who draw their own control should use a real control. | — | — | untestable: needs human judgment, and the rest is advice for authors |
| RV-76 | [#security-privacy](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#security-privacy) | The security and privacy considerations restate the rows above (no value exposed, autofill, activation, hiding, password-field behavior, CSS can't unmask, a masked text field is not a password field). | the rows they restate | — | covered by those rows; the fingerprinting and shoulder-surfing points are claims about the design, untestable |
| RV-77 | [#example-checkbox](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-checkbox) | Example: a "Show password" checkbox sets `revealed` from its `change` event, and the `reveal` event unchecks it when the password hides on blur. | examples.html: "the \"Show password\" checkbox example"; native demo check and look check | testdriver | covered |
| RV-78 | [#example-cancel](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-cancel) | Example: a `beforereveal` listener that refuses outside a secure context. | examples.html: "the secure-context example" (the password shows exactly when the page is a secure context, beside a control field revealed by the same click, so the test is right on http and https) | testdriver | covered |
| RV-79 | [#example-new-password](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-new-password) | Example: the sign-up form; the password hides on submission. | examples.html: "the sign-up example hides the password on submission" | testdriver | covered |
| RV-80 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | `reveal` on a text, search, tel, url, or email field makes a masked text field, while it has the attribute and is in one of those states: the value is "rendered obscured", each character drawn as the masking character, as password fields are drawn; the type and value do not change. | masked.html: "a … field with reveal is drawn masked" (5), "a text field without reveal is not masked" (guard), "adding reveal to a text field masks its value, and removing it shows the value again", "a password field with reveal whose type changes to text stays masked", "a masked text field is drawn with the masking character of a password field", "an input with reveal is a masked text field when its type attribute is missing, unknown, or in another case"; manual/masked-field-manual.html step 1 | automated + manual | covered |
| RV-81 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | A masked text field can be revealed and hidden again, exactly as a password field: the same state, events, rules, and `:revealed`. While revealed, the value is rendered as plain text. | masked.html: "a masked … field can be revealed and hidden again" (5), ":revealed matches a revealed masked text field", "revealed stays false on a text field without reveal", "a masked text field that is disabled or not connected cannot be revealed, …", the "a revealed masked text field hides when …" subtests (7) | testdriver | covered |
| RV-82 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | "No CSS property switches it off": not `masked-character`, and not `-webkit-text-security: none`, whatever its specificity or importance. | masked.html: "CSS cannot switch the masking off", "an id selector or a style attribute with -webkit-text-security: none cannot switch the masking off", "an !important rule or an !important inline style cannot switch the masking off"; the `masked-character` rows RV-89 and RV-94 | automated | covered |
| RV-83 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | Copying and cutting a masked text field are blocked wherever they are for a password field, whether or not the value shows. | type-clipboard.https.html: "copying a masked text field puts on the clipboard what copying a password field does", "cutting a revealed password or a masked text field does what cutting a hidden password does"; manual/masked-field-manual.html step 3 (the keyboard) | testdriver + manual | covered |
| RV-84 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | Spelling and grammar checking, automatic capitalization, autocorrection, and predictive text are off for a masked text field; its value is not saved in form history and not restored in session history. | manual/masked-field-manual.html step 4; native demo look check "A masked text field gets no spelling marks, and its value isn’t kept in form history" | manual | partly: spelling marks, input methods, and form history aren't web-exposed |
| RV-85 | [#hiding-again](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#hiding-again) | Hide when the `type` attribute changes state (IDL attribute, content attribute set or removed), "even from one kind of obscured field to another"; changing back doesn't reveal again. | hiding.html: "the password hides when the type IDL attribute is set", "… when the type content attribute is set", "switching the type away and back leaves the password hidden", the "the password hides at once when …, and reveal fires" subtests for the type IDL attribute, the type content attribute set, set to text, and removed, "hiding when the type IDL attribute is set fires beforereveal, then reveal"; masked.html: "a revealed masked text field hides when the type changes to another text-like state", "… to password", "… to a state that is not obscured", "a password field whose type changes to text hides, and can then be revealed as a masked text field" | testdriver | covered |
| RV-86 | [#the-reveal-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-reveal-button) | Note: a button hidden with `::reveal { display: none }` isn't rendered, so it adds no tab stop. | masked.html: "a reveal button hidden with ::reveal { display: none } is not a tab stop"; examples.html: "the example that hides every reveal button" | testdriver | covered |
| RV-87 | [#ua-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#ua-button) | A user agent may render its own reveal button on a password field without `reveal`. That button follows every rule here (`::reveal`, the algorithms, the events, `revealed`, `:revealed`, hiding again), need not be a tab stop, and script can't reveal the field. | idl.html: "revealed stays false without the reveal attribute", "revealed is false without the reveal attribute, …" (script can't reveal); manual/reveal-button-manual.html step 9; native demo look check "A password field without reveal has no button from this spec; a browser’s own button follows the same rules" | testdriver + manual | partly: the button is optional ("may"), and no API can press it |
| RV-88 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | Setter step 3: a refused `revealed = true` reports a warning to the console that says why; a canceled `beforereveal` is not a refusal and gives no warning; a field that is already revealed gives none. | manual/reveal-button-manual.html step 8; native demo look check "A refused revealed = true warns in the console, and a canceled beforereveal doesn’t" | manual | partly: a page can't read the console. WPT's `test_driver.bidi.log.entry_added` could, but this repository's runner doesn't implement it |
| RV-89 | [#propdef-masked-character](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#propdef-masked-character) | `masked-character` takes `auto`, `disc`, `circle`, `square`, `star`, `heart`, or a string, and nothing else: it has no value, such as `none`, that shows the text. Its initial value is `auto`, and it is inherited. | masked.html: "masked-character takes auto, the shape keywords, or a string, and has no value that unmasks", "masked-character is auto at first and is inherited"; examples.html: "the masked-character example" | automated | covered |
| RV-90 | [#the-masked-character-property](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-masked-character-property) | The chosen character is drawn once for each character of an obscured value.<br><br>A string that is empty, holds more than one grapheme cluster, or holds only white space or characters that draw nothing behaves as `auto`; a string of one grapheme cluster is one character, however many code points it has. | masked.html: "masked-character chooses the character that is drawn", "masked-character chooses the character of a masked text field too", "a masked-character string that is not one visible character behaves as auto", "a masked-character string of white space or of a character that draws nothing behaves as auto", "a masked-character string of one grapheme cluster made of several code points is one character" | automated | covered |
| RV-91 | [#dom-htmlinputelement-revealed](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#dom-htmlinputelement-revealed) | Setter step 2: when the revealed state is already true, setting it to true returns: no events (and no warning). | idl.html: "setting revealed to true on a revealed field fires no events" | testdriver | covered |
| RV-92 | [#masked-fields](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#masked-fields) | "Everything else follows the field's type": validation, the selection API, and submission work as without the attribute, and so do `inputmode`, the on-screen keyboard, and `autocomplete` tokens such as `one-time-code`.<br><br>The field is a text field before, while, and after its value shows (#not-a-text-field). | masked.html: "a masked text field keeps the validation, selection, and submission of its type", the type assertions in "a … field with reveal is drawn masked" and "a masked … field can be revealed and hidden again"; examples.html: "the security answer example"; manual/masked-field-manual.html step 4 (the keyboard and autofill of a code) | automated + manual | covered (what script can see; the on-screen keyboard and autofill are manual) |
| RV-93 | [#ua-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#ua-button) | A user agent "must not render its own button, or mask the value, on a field in any other state that has no `reveal` attribute". | masked.html: "a text field without reveal is not masked" (guard), "revealed stays false on a text field without reveal", "a text field without reveal has no tab stop of its own, while a field with reveal has one"; manual/reveal-button-manual.html step 9 (no button is drawn) | automated + testdriver + manual | covered |
| RV-94 | [#the-masked-character-property](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-masked-character-property) | `masked-character` applies to obscured fields, both kinds, and "chooses the character and nothing else": it masks nothing by itself, and a revealed value is plain text whatever it says. | masked.html: "masked-character chooses the character of a masked text field too", "masked-character does not mask a field that is not obscured", "a revealed field with masked-character shows its value as plain text" | automated + testdriver | covered |
| RV-95 | [#propdef-masked-character](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#propdef-masked-character) | The computed value is the specified keyword or string (also a string that behaves as `auto`), and the animation type is discrete. | masked.html: "the computed value of masked-character is the specified keyword or string", "masked-character animates discretely" | automated | covered |
| RV-96 | [#the-masked-character-property](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#the-masked-character-property) | Which character each keyword draws (`auto`: the platform's; `disc` •; `circle` ◦; `square` ▪; `star` ∗ or *; `heart` ♥), "in the field's font and color". | masked.html: "the heart keyword draws U+2665, as the string does" (the only keyword with one exact character); manual/masked-field-manual.html step 5; native demo look check "The PIN shows asterisks, the gift code dashes, and the field in the playful form hearts" | automated + manual | partly: script can measure the drawn text but can't see which glyph or color it is, and the other keywords allow more than one character |
| RV-97 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | The button's name is the user agent's, in the user's language, not the page's. | manual/assistive-technology-manual.html steps 1 and 4 | manual | partly: the button isn't an element, so testdriver's label command can't reach it |
| RV-98 | [#a11y](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#a11y) | A masked text field is exposed as a text field whose value is protected, the way a password field is. | manual/assistive-technology-manual.html step 4; native demo look check "A masked text field is exposed as a text field whose value is protected" | manual | partly: testdriver can ask for a role and a name, not for the protected state |
| RV-99 | [#example-intro-masked](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-intro-masked) | Examples: the recovery code and the security answer. The value is masked as the user types, the field is still a text field that `[type=password]` doesn't match, the value can be shown, and the same rules hide it again. | examples.html: "the recovery code example", "the security answer example" (typed with real keys) | testdriver | covered |
| RV-100 | [#example-hide-ua-button](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-hide-ua-button) | Example: `input::reveal { display: none; }` is a valid rule that removes the reveal button of any field. | examples.html: "the example that hides every reveal button" (the rule parses, and the field has no tab stop for a button); native demo look check "The “Show password” checkbox …" | testdriver + manual | covered (on a user agent's own button: manual, RV-87) |
| RV-101 | [#example-masked-character](https://arronei.github.io/HTML-Additions/reveal-attribute/spec/#example-masked-character) | Example: the three `masked-character` rules are valid, and the form's value is inherited by the obscured field inside it. | examples.html: "the masked-character example"; native demo check "masked-character is auto at first, and is inherited, as in the spec’s example" | automated | covered |

## Subtests that pass in a browser without the feature

`node tools/run-tests.mjs --baseline reveal-attribute`, run in a stock Chromium, fails if any subtest passes that isn't
in [baseline-passes.json](baseline-passes.json), or a listed one fails. Before the first pass, 0 of 35 subtests passed
in stock Chromium, and the proposal had no baseline-passes.json. Now 2 of 194 pass, both guards, and `--baseline`
exits 0:

| Subtest | Why it passes without the feature |
| --- | --- |
| rendering.html: "a password field without reveal is obscured and submits as before" | Guard: the attribute is opt-in (#the-content-attribute), so a password field without it is obscured, keeps its type, and submits as before, with or without the feature. It would catch an implementation that changes every password field. |
| masked.html: "a text field without reveal is not masked" | Guard, added with the spec change: masking is opt-in, and a user agent "must not … mask the value, on a field in any other state that has no reveal attribute" (#masked-fields, #ua-button).<br><br>A text field without the attribute is drawn as plain text and keeps its type, with or without the feature. It would catch an implementation that masks every text field. |

Two subtests of the first pass passed in stock Chromium while they were written, because setting `revealed` there only
adds an expando that reads back true: "one activation can reveal two fields" and "copying a revealed password puts on
the clipboard what copying it hidden does".

Both now first assert that `revealed` is an attribute of `HTMLInputElement`.

Every subtest that expects something to stay hidden, masked, ignored, or unchanged also shows, in the same subtest,
that the feature is there: the field itself revealed or masked before the change, a control field revealed by the same
click, or, for `masked-character`, that the property is supported.

The subtests added for the spec change were checked the same way: none of them passes in stock Chromium.

## Changes to existing subtests (needs owner approval)

These subtests existed before the first pass. In that pass none was renamed, no assertion was removed or weakened, no
comparison was changed, and new cases went into new subtests.

The rows marked "spec change" came later: the session that changed the spec made the first three, because the spec
reversed what they asserted, and the rest were made when the tests were reconciled with the spec.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| Every existing subtest in idl.html, events.html, hiding.html, css.html, and type.html | Short messages ("hidden", "attribute", "selection") or none. | Messages only: each says what the spec expects and which section says so. In hiding.html and type.html, `assert_true(input.revealed, 'revealed')` became the shared `assert_revealed(input)`, the same assertion with a longer message. | Brief, item 2. |
| resources/reveal.js `revealFromClick()` | Asserted `'revealed' in HTMLInputElement.prototype` with the message "revealed is supported". | The same assertion, with the message "precondition: HTMLInputElement should have a revealed attribute (#the-idl-attributes)". The file also gained `fixture()`, `revealAllFromClick()`, `assert_revealed()`, and `recordReveal()`. | Messages only. |
| idl.html "revealed stays false when the type is text" (spec change, made with the spec; **renamed**) | A field with `reveal` whose type is `text` stays hidden when `revealed` is set to true from a click. | Renamed "revealed stays false when the type is number", and the field's type is `number`: a number field with `reveal` stays hidden. | Wrong per the current spec: a text field with `reveal` is a masked text field, an obscured field that can be revealed (#masked-fields, #can-be-revealed).<br><br>The opposite of the old assertion is now in masked.html "a masked text field can be revealed and hidden again". The old name would say something the spec no longer does, so it couldn't be kept. |
| manual/reveal-button-manual.html step 2 "The button works from the keyboard, and focusing it doesn't hide the password" (spec change) | The tester reached the button "by Tab if it is its own focus stop or by the browser's shortcut (Alt+F8 in Microsoft Edge)". | The tester presses Tab once in the field and must land on the button, not on the next field; the status line must still show focus on the field and no `blur`; a second Tab moves on. The step has a "Next field" now. The name is unchanged. | Wrong per the current spec: on a field with `reveal` the button "must be a tab stop of its own", straight after the field (#the-reveal-button, #a11y). A shortcut alone no longer passes. |
| resources/manual.js (spec change) | A step's fields had to be password fields with `reveal`. The status line listed `beforereveal`, `reveal`, `click`, `input`, and `change`. | A field may also be a text-like field with `reveal`, and then the step also checks by script that a text field with `reveal` is drawn masked.<br><br>`data-plain-fields` names fields without `reveal`, and `data-needs="masked-character"` checks for the property. The status line lists `blur` too. | The new manual steps use masked text fields, fields without `reveal`, and `masked-character` (#masked-fields, #ua-button, #the-masked-character-property), and step 2 needs to show that no `blur` fires (#the-reveal-button). No existing check was removed. |
| masked.html "a masked text field is drawn with the masking character of a password field" (approved by the owner 2026-12-22) | Compared the `scrollWidth` of a text field with `reveal` against a password field without `reveal`. | The password field has `reveal` too, so both fields have the reveal button and only the masking differs. | The spec doesn't say the button is left out of `scrollWidth`, and Chromium counts an in-field button in it (15px on search and number fields), so a correct implementation failed the old comparison. |

Subtests that were new in the first pass (so not in the table above) were changed with the spec. They are listed here
so a reviewer can follow them:

- idl.html "revealed stays false on inputs in every other state, while a password field is revealed by the same
  activation" was **renamed** "revealed stays false on inputs that are neither password nor text-like fields, while a
  password field is revealed by the same activation", and its list of 21 types lost `text`, `search`, `email`, `url`,
  and `tel`, which can now be revealed (#masked-fields).

  Its message cites #masked-fields. Made with the spec change.
- css.html ":revealed matches only input elements whose revealed state is true": its `type="text"` field with `reveal`
  became `type="number"`. The click would now reveal a text field, and `:revealed` would match it
  (#the-revealed-pseudo-class). Made with the spec change.
- idl.html "setting revealed to true does nothing once the click's transient activation was consumed": two messages
  cited "setter step 2", and the activation check is step 3 now (#dom-htmlinputelement-revealed). Messages only.
- masked.html, written with the spec change, was brought to the template when the tests were reconciled: the seven "a
  revealed masked text field hides when …" subtests shared two ids, and each has its own now; nothing else in them
  changed.
- type-clipboard.https.html "copying a masked text field puts on the clipboard what copying a password field does",
  also written with the spec change, said the copy "stays blocked while the value shows" without checking that the
  value showed. It now asserts that the field was revealed when it was copied. An assertion was added, none changed.

After review of the first pass, some of its new subtests were split or moved, with no assertion removed or weakened.
Their changes need no approval, but are listed here so a reviewer can follow them:

- hiding.html "changes that keep the field revealable, such as other attributes, a new reveal value, or a type in
  another case, leave it revealed" became "changes that keep the field revealable, such as other attributes or a new
  reveal value, leave it revealed", and its `setAttribute('type', 'PASSWORD')` case moved to a new subtest, "setting
  the type attribute to \"PASSWORD\", the Password state in another case, leaves the password revealed".

  The polyfill fails only the `PASSWORD` case, and with it in the same subtest that failure hid every other case of
  the subtest.
- events.html "beforereveal and reveal are trusted ToggleEvents fired at the input, not composed" became "beforereveal
  and reveal are ToggleEvents fired at the input, neither bubbling nor composed", and its `isTrusted` assertion moved to
  a new subtest, "beforereveal and reveal fired by the user agent are trusted", for the same reason: the polyfill can't
  fire trusted events.
- hiding.html "a revealed field that doesn't have focus stays revealed while focus moves between other elements": its
  three fields are now in one form, so focus moving between fields of the field's own form is checked too.
- type.html "copying a revealed password puts on the clipboard what copying it hidden does" moved, unchanged, to
  type-clipboard.https.html: the asynchronous clipboard API it reads with needs a secure context.
- examples.html "the secure-context example" asserted `isSecureContext` as a precondition; it now expects the
  password to show exactly when the page is a secure context, beside a control field revealed by the same click.

## What the spec change did to the tests

The spec change (commit fc29351) made `reveal` apply to text, search, tel, url, and email fields, which it masks;
added the `masked-character` property; made the reveal button a tab stop on fields with the attribute; made a refused
`revealed = true` warn in the console; made a change of `type` hide the value even between two kinds of obscured
field; and allowed a user agent's own button on a password field without the attribute.

That session added masked.html (28 subtests) and a second subtest in type-clipboard.https.html, changed the three
subtests listed above, and left the rest of this file, the manual tests, and most of the native demo as they were.

Reconciling the tests with the spec found these gaps, each closed with a new subtest (27 in all: 22 in masked.html, 4
in examples.html, 1 in type-clipboard.https.html):

- Masking was only checked on a field that had `reveal` from the start. New: adding and removing the attribute, a
  password field whose type changes to text, a missing or unknown `type` (the spec's own examples have no `type`),
  the masking character being a password field's, and a disabled or disconnected masked text field.
- "Everything else follows the field's type" had no test. New: validation, the selection API, and submission.
- A `type` that changes without changing state, and a `beforereveal` listener that changes a masked text field's type.
- "No CSS property switches it off" was checked with one class selector, which a masking rule of ordinary author
  specificity survives. New: an id selector, a style attribute, and `!important`.
- The tab stop tests accepted any focused element that wasn't the next field. The spec says more: `activeElement` is
  still the field and no `blur` fires. New: a subtest that asserts exactly that, one for a masked text field, and one
  that a text field without `reveal` gets no tab stop.
- Cutting was manual only. New: a subtest for a revealed password and a masked text field, hidden and shown.
- `masked-character`: the computed value, discrete animation, masked text fields, fields that aren't obscured, a
  revealed field, a string of one grapheme cluster with several code points, strings that draw nothing, and `heart`.
- The spec's four new examples.

Two requirements moved from manual to automated, because Tab can be pressed by testdriver now that the button is a tab
stop: RV-28 and RV-29 (and RV-34 with them).

The manual pages gained a page for masked text fields and `masked-character` (5 steps), steps 8 (the console warning)
and 9 (a user agent's own button) in reveal-button-manual.html, and step 4 (a masked text field in the accessibility
tree) in assistive-technology-manual.html.

## Polyfill results

Before the first pass 32 of 35 subtests passed with the polyfill, and expected-failures.json listed the other 3. After
it 99 of 131 passed.

The spec change updated the polyfill (masked text fields, the warning, hiding on any change of `type`, and canceling
`copy` and `cut`, which took "copying a revealed password …" off the list) and left 123 of 160 passing.

Now 141 of 194 pass, and [expected-failures.json](../polyfill/expected-failures.json), rewritten with
`--update-expectations` after every failure was triaged, lists 53. Each is in the polyfill README's [expected
failures](../polyfill/README.md#expected-failures-in-the-conformance-tests), with its kind:

- **Limit of script** (38):

  - script can't add `::reveal` or `:revealed` (all 8 css.html subtests, masked.html ":revealed matches a revealed
    masked text field" and "a reveal button hidden with ::reveal { display: none } is not a tab stop", examples.html
    "the example that hides every reveal button"; difference 2)
  - script can't add a CSS property (the 12 `masked-character` subtests in masked.html and examples.html "the
    masked-character example"; difference 15)
  - the polyfill's button is an element of its own, so focusing it moves `activeElement` and blurs the field
    (masked.html "pressing Tab in a field with reveal moves to its reveal button: …", "pasting while the reveal button
    has the focus …", and the two "… moves the focus from its reveal button to its text"; difference 2)
  - events made by script aren't trusted (events.html "beforereveal and reveal fired by the user agent are trusted";
    difference 9)
  - script can't unmask a password field, so it switches the type to text (type.html "the type content attribute stays
    \"password\"" and "revealing changes no attribute and nothing else in the DOM"; difference 1)
  - the mutation observer sees DOM changes a microtask late (7 hiding.html "the password hides at once when …, and
    reveal fires" subtests: `reveal` removed, the `type` content attribute set or removed, disabled, fieldset
    disabled, removed, form removed; difference 3).
- **Polyfill gaps** (13):

  - hiding.html "at once" for the `reveal` IDL attribute set to false (the polyfill defines that setter, so it could
    hide at once; difference 3), for `setAttribute('type', 'text')` (difference 4), for `submit()`, plus "hiding when
    the form is submitted with submit() fires beforereveal …" and "when submit() skips the submit event, the password
    hides before formdata listeners run" (difference 4), for `setRangeText()` (difference 4), for a field moved in the
    document (difference 10), and for the `value` attribute (difference 11)
  - "the password hides when focus leaves a field in a shadow tree" (difference 7)
  - idl.html "reveal and revealed are Web IDL attributes of HTMLInputElement only" and "onbeforereveal and onreveal
    are on SVG and MathML elements too, through GlobalEventHandlers" (difference 12), and "the onbeforereveal and
    onreveal content attributes are event handlers" (difference 8)
  - masked.html "an !important rule or an !important inline style cannot switch the masking off": the polyfill masks
    with an `!important` rule in a style sheet, which an `!important` declaration in the field's style attribute beats
  - it could set that declaration itself (difference 14).
- **Polyfill bugs** (2): hiding.html "setting the type attribute to \"PASSWORD\", the Password state in another case,
  leaves the password revealed", and masked.html "a type attribute that keeps a masked text field in the Text state
  leaves it revealed": the polyfill hides whenever the `type` attribute is written, also when the state stays the same
  (difference 13).

## Mutation check

Ten wrong implementations, each a copy of the polyfill changed in one plausible way, were run against the tests (the
polyfill file swapped in and restored, checked with `cmp`). Every one fails at least one subtest that the real
polyfill passes:

| Wrong implementation | Caught by |
| --- | --- |
| Reveal doesn't check again after `beforereveal` | events.html: the four "a beforereveal listener that … stops the password from showing" subtests |
| Disabled means the element's own `disabled` attribute only | hiding.html "the password hides when a fieldset around the field is disabled"; idl.html "revealed is false inside a disabled fieldset, …", "… inside a disabled fieldset that is inside an enabled one, …" |
| `reveal` events aren't coalesced | events.html "changes in one task fire one reveal event", "revealing, hiding, and revealing again in one task …", "hiding and revealing again in one task …", "reveal events are coalesced per element"; idl.html "setting revealed to false on a hidden field fires no events" |
| Coalesced, but with the newest old state | events.html "changes in one task fire one reveal event", "hiding and revealing again in one task …", "reveal events are coalesced per element"; idl.html "setting revealed to false on a hidden field fires no events" |
| `reveal` fires in a microtask | events.html "reveal fires in a task, not a microtask", "revealing fires a cancelable beforereveal, then reveal in a later task", and 7 more |
| Any focus change hides every revealed field | hiding.html "a revealed field that doesn't have focus stays revealed while focus moves between other elements"; idl.html "setting revealed to true on a revealed field fires no events" |
| Any submission hides every revealed field | hiding.html "submitting a form hides its fields, also those associated by the form attribute, and no others" |
| Hiding sets the state before `beforereveal` | events.html "beforereveal fires before the revealed state changes, in both directions"; hiding.html: five "hiding when … fires beforereveal while the password still shows, then reveal" subtests |
| Any `input` event hides the password (so typing does) | hiding.html "the password stays revealed while the user types and deletes" |
| The setter hides only for `false` itself (`=== false`) | idl.html "revealed converts the value it is set to to a boolean" |

Six of the ten (no check after `beforereveal`, focus, submission, state before `beforereveal`, typing, the setter's
conversion) survived the tests as they were before this work.

An independent review then ran more wrong implementations, and five survived. Each is now caught (rerun the same way,
the polyfill restored and checked with `cmp`):

| Wrong implementation | Caught by |
| --- | --- |
| The setter accepts sticky activation (`hasBeenActive`) instead of transient activation | idl.html "setting revealed to true does nothing once the click's transient activation was consumed" |
| Any attribute change other than a few hides the password | hiding.html "changes that keep the field revealable, such as other attributes or a new reveal value, leave it revealed" (before the split, the polyfill's `PASSWORD` bug failed that subtest anyway, so it hid this) |
| Hiding because the field can no longer be revealed fires no `beforereveal` | hiding.html: the five "hiding when … fires beforereveal, then reveal" subtests |
| The events are composed | events.html "beforereveal and reveal are ToggleEvents fired at the input, neither bubbling nor composed" (before the split, the polyfill's untrusted events failed that subtest anyway) |
| Focus leaving any field of a form hides every revealed field of that form | hiding.html "a revealed field that doesn't have focus stays revealed while focus moves between other elements" (now with its fields in one form) |

### After the spec change

Fifteen more wrong implementations of the new and changed behavior were run the same way against the 187 subtests
(each swapped in for the polyfill, then the polyfill restored and checked with `cmp`). Every one is caught:

| Wrong implementation | Caught by |
| --- | --- |
| Only text, search, and tel fields are masked (url and email forgotten) | masked.html: "a url field with reveal is drawn masked", "a masked url field can be revealed and hidden again", the same two for email, "an input with reveal is a masked text field when its type attribute is missing, unknown, or in another case", "a masked text field keeps the validation, selection, and submission of its type" |
| The state is read from the `type` content attribute, so a field with no `type`, or an unknown one, isn't masked | examples.html: "the recovery code example", "the security answer example"; masked.html: "an input with reveal is a masked text field when its type attribute is missing, …" |
| A change of `type` hides only when the field can no longer be revealed, so text to search or to password stays revealed | masked.html: "a revealed masked text field hides when the type changes to another text-like state", "… to password" |
| Reveal doesn't compare the `type` state after `beforereveal` | events.html: "a beforereveal listener that changes the type stops the password from showing"; masked.html: the two "a beforereveal listener that changes a masked text field's type to … stops the value from showing" subtests |
| Copy and cut are blocked on a masked text field only while it is hidden | type-clipboard.https.html: "copying a masked text field puts on the clipboard what copying a password field does", "cutting a revealed password or a masked text field does what cutting a hidden password does" |
| Copy is blocked, cut isn't | type-clipboard.https.html: "cutting a revealed password or a masked text field does what cutting a hidden password does" |
| Script can reveal a password field without the `reveal` attribute (as if it had the user agent's own button) | idl.html: "revealed stays false without the reveal attribute", "revealed is false without the reveal attribute, …", "setting revealed doesn't throw, even when it does nothing"; hiding.html: "the password hides when the reveal attribute is removed", "hiding when the reveal attribute is removed fires beforereveal, then reveal"; events.html: "a beforereveal listener that removes the reveal attribute stops the password from showing" |
| Masking is an ordinary style rule that the page's CSS can override | masked.html: "an id selector or a style attribute with -webkit-text-security: none cannot switch the masking off" |
| The reveal button of a masked text field isn't a tab stop | masked.html: "the reveal button of a masked text field is a tab stop after the field" |
| A refused `revealed = true` throws a "NotAllowedError" instead of warning | idl.html: 12 subtests, among them "setting revealed doesn't throw, even when it does nothing" and "setting revealed to true does nothing without transient activation"; masked.html: "revealed stays false on a text field without reveal", "a masked text field that is disabled or not connected cannot be revealed, …" |
| A masked text field isn't masked again after it was shown once | masked.html: the five "a masked … field can be revealed and hidden again" subtests |
| A field stays masked after its `reveal` attribute is removed | masked.html: "adding reveal to a text field masks its value, and removing it shows the value again" |
| A masked text field is drawn with another masking character than a password field | masked.html: "a masked text field is drawn with the masking character of a password field" |
| A disabled masked text field can be revealed (the disabled check is for password fields only) | masked.html: "a revealed masked text field hides when the field is disabled", "a masked text field that is disabled or not connected cannot be revealed, …" |
| Every text field gets a button that is a tab stop, with or without `reveal` | masked.html: "a text field without reveal has no tab stop of its own, while a field with reveal has one" |

Seven of the fifteen (the content attribute, cut, an overridable style rule, the masked field's tab stop, staying
masked without `reveal`, another masking character, a button on every text field) survived the tests as the spec
change left them, and were caught only by the subtests added since.

The polyfill fails every `masked-character` subtest, the `:revealed` and `::reveal` subtests, and the subtest that
`activeElement` stays on the field, because script can't do those things at all, so no wrong implementation of them
could be run this way.

Those subtests were checked by reading them against the spec, and each first asserts that the property or selector is
supported, so none passes in a browser without the feature.

## Ambiguities

Listed for the editor; the spec is unchanged. Items 12 to 19 came with the change that added masked text fields,
`masked-character`, the tab stop, the console warning, and the user agent's own button. No earlier item was settled
by that change.

1. **Events in the middle of DOM changes.** Hide the password always fires `beforereveal` synchronously, so when a
   field stops being revealable because `reveal` or `type` changed, it was disabled, or it was removed, script would
   run inside attribute change or removing steps.

   HTML avoids that: hiding a popover on removal or on an attribute change passes "fireEvents" false. The tests follow
   the spec as written: they expect `beforereveal` and then `reveal` for those changes too, checked after two tasks
   because of Ambiguity 2.

   If the spec gains a "fire events" flag for those cases, as popovers have, the five "hiding when … fires
   beforereveal, then reveal" subtests in hiding.html and the "a revealed masked text field hides when …" subtests in
   masked.html would change.
2. **When, for "can no longer be revealed" and for a change of `type`.** The spec gives the exact point for focus,
   submission, and visibility, but not for the DOM changes. The tests expect the password hidden before the change
   returns.
3. **Setting the same value.** Is `input.value = input.value` a value change? HTML's value setter runs its steps either
   way. Not tested.
4. **Script editing.** `setRangeText()` is tested as a change "other than by the user editing it". Whether
   `execCommand('insertText')` and other editing commands from script count as the user editing isn't said. Not tested.
5. **Moves.** A field moved with `append()` is removed and inserted, so it hides (tested). A field moved with
   `moveBefore()` stays connected throughout; whether it hides isn't said. Not tested.
6. **`::reveal` that doesn't exist.** CSSOM doesn't say what `getComputedStyle(input, '::reveal')` returns for a field
   without a button, so "exists only while the element has one" isn't tested. css.html tests only that author rules
   reach the button through `getComputedStyle()` while it exists; the Chromium patch's `::reveal` has no pseudo-element
   style of its own and fails that subtest.
7. **System focus.** Whether the password hides when the window loses focus (another application, another window)
   isn't said: HTML's focus update steps don't run for that. The Chromium patch hides then. Not tested.
8. **Read-only fields.** The conditions in "can be revealed" don't exclude read-only fields, so idl.html expects one to
   be revealed by script. The spec doesn't say whether its button works; the Chromium patch's doesn't.
9. **Inert fields.** An inert field (in an inert subtree or behind a modal dialog) can be revealed by script by the
   conditions as written. Not tested.
10. **Activation.** The setter checks transient activation and doesn't consume it, so one click can reveal several
    fields (tested). If that isn't intended, the setter should consume it.
11. **Session history.** "Is not restored in session history" can't be observed for a revealed field, because the
    password hides when the page is hidden, before it is saved. The sentence may just restate password-field behavior.
    For a masked text field it does change something a user can see (a text field's value is normally restored); that
    is a manual step, masked-field-manual.html step 4.
12. **Removing `reveal` where the user agent draws its own button.** "Can be revealed" is true when the field has the
    attribute "or the user agent is rendering its own reveal button".

    In a browser that draws its own button on every password field, removing `reveal` from a revealed password field
    leaves it revealable by that definition, yet #hiding-again gives "its reveal attribute is removed" as an example
    of a field that can no longer be revealed. The tests expect it to hide, as the example says.
13. **The tab stop's details.** Settled in part by the owner on 2026-12-25: Space and Enter press the focused button,
    and nothing is typed in the field while the button has the focus (RV-102, RV-103).

    The spec still doesn't say whether a field with `tabindex="-1"` or a positive `tabindex` changes the button's
    place in the order, or what `:focus` and `:focus-visible` match while the button has focus (the last is an open
    issue in the spec).

    The user agent may stop drawing the button while the value is empty, so the tab stop can come and go as the user
    types. The tests use fields with a value and no `tabindex`, and press Tab once from the field.
14. **Focus events at the button.** "No `blur` fires" when focus moves from the field to its button. Whether `focus`
    or `focusin` fires at the field when focus arrives at the button from elsewhere (Shift+Tab from the next field),
    and whether that counts as the field gaining focus, isn't said. Not tested.
15. **One character.** A `masked-character` string's character is "one grapheme cluster", and an open issue asks
    whether an emoji or a combining sequence should be allowed.

    The tests follow the normative text: a letter with a combining mark is one character and is drawn. "Characters
    that draw nothing" has no definition; the tests use a zero width space, a no-break space, and a tab. A character
    the field's font has no glyph for isn't tested.
16. **Characters of the value.** The masking character is drawn "once for each character of the value". Whether a
    surrogate pair or a grapheme cluster in the value is one character or several isn't said. Not tested.
17. **The keywords' characters.** `disc`, `circle`, and `square` are a character "or one like it", and `star` is one of
    two, so only `heart` is tested against an exact character. `auto` and `disc` may or may not be the same.
18. **Other `-webkit-text-security` values.** `none` "has no effect on an obscured field". Whether `circle` or
    `square` still changes the character there, and which wins against `masked-character`, isn't said. Not tested.
19. **The warning.** A page can't read the console, so the warning is a manual step. The spec doesn't say whether
    repeated refusals each warn (an open issue asks whether autofill refusals should), or what the message says beyond
    "why the value was not revealed". Dragging selected text out of a revealed field is another way a value leaves it;
    the spec speaks of copying and cutting only.
