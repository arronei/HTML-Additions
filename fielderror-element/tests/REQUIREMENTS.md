# The fielderror element: requirements and tests

<!-- {% raw %} The site is built with Jekyll, which could read braces below as Liquid. -->

Every testable requirement in the [Fielderror Element
spec](https://arronei.github.io/HTML-Additions/fielderror-element/spec/), section by section, with the subtests that
check it: explicit "must" statements and the requirements the spec states as plain declaratives.

Rows marked derived follow from the normative text together with HTML or CSS, or restate a non-normative section that
does.

The sections "For later", "Alternate proposals", "Open issues", and "More examples" have no rows; what the tests
assume about the open issues is [below](#open-issues-that-the-tests-take-a-side-on).

Rows from FE-71 on were added for the spec's amendment of 2026-12-24, and stand beside the rows they belong to.

How it's checked:

- **automated** (testharness.js or a reftest, no input)
- **testdriver** (testdriver.js keys, clicks, and taps, run by `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 82 requirements.

- **62 covered** (12 of them marked derived)
- **12 partly** (the browser's bubble, the message's language, the accessible description, the invalid state, and what
  is announced: a person checks them, because no script or testdriver command can)
- **0 gaps**
- **8 untestable**

The tests have 214 subtests in 16 files, 2 of them reftests (each case of a loop counts as one). In a browser without
the element 4 pass: the no-regression guards in [baseline-passes.json](baseline-passes.json), all in parsing.html.

With the polyfill 167 pass, 45 are expected failures, and 2 fail in most runs and pass in some. Of those 47, 0 are
limits of script, 40 are polyfill gaps, and 7 are polyfill bugs
([below](#polyfill-differences-found-by-the-subtests)).

A scratch script that fills those gaps passed the first 213, so every subtest can pass.

Before the requirement-by-requirement pass of 2026-12-23 the tests had 31 subtests in 6 files. None passed in a browser without
the element, but one ended when.html with a harness error there. The pass added 182 subtests, in new files and, in the six
existing files, under a comment that marks them.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| FE-1 | [#the-fielderror-element](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-fielderror-element) | Categories, contexts ("not inside a `label` element"), and content model ("no labelable element or `fielderror` element descendants"). | — | — | untestable: authoring requirements, for a conformance checker |
| FE-2 | [#the-fielderror-element](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-fielderror-element) | The element uses `HTMLFieldErrorElement`, however it is made, in the HTML namespace only. | idl.html: "fielderror elements are HTMLFieldErrorElement objects", "the parser and every way to create an element make HTMLFieldErrorElement objects, in the HTML namespace only"; rendering.html: "an element named fielderror in another namespace is not a fielderror element" | automated | covered |
| FE-3 | [#the-fielderror-element](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-fielderror-element) | Note: "The parser needs no change": it parses "as an ordinary element with an end tag". | parsing.html: all 4 subtests | automated | covered (no-regression guards: they pass without the feature too) |
| FE-4 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | Authoring: "its value must be the ID of a submittable element in the same tree". | — | — | untestable: an authoring requirement; what a user agent does otherwise is FE-6 |
| FE-5 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | Reported control: "the first element in tree order … whose ID is the value of the `for` attribute": exact, not trimmed or split, first of duplicates. | idl.html: "control is the first element with the ID, if it is submittable", "control is any submittable element, whatever its state, and nothing else", "control follows IDs and the tree at once" | automated | covered |
| FE-6 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | "… and it is a submittable element. Otherwise it is null": `button`, `input` (hidden and disabled too), `select`, `textarea`, form-associated custom elements; nothing else, also when a later element with the ID is submittable. | idl.html: "control is the first element with the ID, if it is submittable", "control is any submittable element, whatever its state, and nothing else" | automated | covered |
| FE-7 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | The lookup is in "the `fielderror` element's tree": not across a shadow boundary, slotted or not; also in a tree that is not in the document. | idl.html: "control is looked up in the element's own tree", "control is looked up in the element's tree also when that tree is not in the document"; trees.html: "a message works in a shadow tree (open)", "a message works in a shadow tree (closed)", "a message never shows for a control in another tree, slotted or not", "the same ID inside and outside a shadow tree names two controls" | automated | covered |
| FE-8 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | Form-associated custom elements "can have a `fielderror` element like any built-in control". | when.html: "a form-associated custom element can have a message"; submission.html: "submitting shows the message of a form-associated custom element, and it goes once the control is valid"; report-validity.html: "reportValidity() shows the message of a custom element …"; what.html: "an empty element shows the message that a custom element gives setValidity()" | automated + testdriver | covered |
| FE-9 | [#the-for-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-for-attribute) | "The `fielderror` element can be anywhere in the tree: before or after the control, or in another part of the page." | which.html: "the first element in tree order shows, wherever it is displayed, and also before its control"; submission.html: "a submission shows the messages of the controls that the form owns, wherever they are, and no others" | automated | covered |
| FE-10 | [#the-match-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-match-attribute) | Authoring: the allowed tokens. | — | — | untestable: an authoring requirement; other tokens are FE-13 |
| FE-11 | [#the-match-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-match-attribute) | Matches when "it has no `match` attribute, or the attribute's value has no tokens". | which.html: "match is a set of ValidityState names, compared ASCII case-insensitively", "match is split on ASCII whitespace only, and names that are not problems match nothing" | automated | covered |
| FE-12 | [#the-match-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-match-attribute) | Matches when "one of the tokens is an ASCII case-insensitive match for the name of a `ValidityState` attribute … that is true for the control": every flag. | which.html: the 10 subtests "match="${flag}" is for ${flag} and nothing else", "match is a set of ValidityState names, compared ASCII case-insensitively", "match="customError" is for setCustomValidity()", "one element can be for several kinds of problem, and the choice follows when one problem turns into another" | automated | covered |
| FE-13 | [#the-match-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-match-attribute) | "… other than `valid`", and "Tokens that name no `ValidityState` attribute match nothing"; tokens are split on ASCII whitespace. | which.html: "match is a set of ValidityState names, compared ASCII case-insensitively", "match is split on ASCII whitespace only, and names that are not problems match nothing" | automated | covered |
| FE-14 | [#the-match-attribute](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-match-attribute) | Note: "A flag added to `ValidityState` later works here without another change." | — | — | untestable: no such flag is in the HTML Standard. In a browser with the matchvalue proposal, `match="valueMismatch"` should work |
| FE-15 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Report requested is "initially false" for each submittable element, a clone included. | when.html: "nothing shows on load, or when an untouched field loses focus", "a control that is not valid in the markup shows no message until it is reported"; report-validity.html: "a clone of a reported control starts with no message" | automated | covered |
| FE-16 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Has a problem to report, 1: "it is a candidate for constraint validation". "[D]isabled or becomes read-only" hides it, and such a control can't be reported. | when.html: "the message follows the control: disabled, read-only, constraints, and value", "a control that is not a candidate for constraint validation never has a message, and is not remembered as reported"; live-updates.html: the cases for `disabled`, `readonly`, a fieldset, and a datalist | automated | covered |
| FE-17 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Has a problem to report, 2: "it does not satisfy its constraints". "It goes away as soon as the value is valid", also while the user types and in the input event. | when.html: "a message shows when the user leaves the field, and goes when the value is valid", "the message is gone in the input event of the key that makes the value valid"; live-updates.html: the cases for the value, constraints, `type`, `checked`, the custom message, and `setValidity()` | automated + testdriver | covered |
| FE-18 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Has a problem to report, 3a: "its user validity is true": after the user changes the value and leaves the field, with a key or a click, and by the time the change event fires. | when.html: "a message shows when the user leaves the field, and goes when the value is valid", "leaving a field with the Tab key shows the message by the time the change event is dispatched", "a value that script sets, with the events it dispatches, shows no message; the same value from the user does" | testdriver | covered (text inputs: HTML sets user validity on blur for `input` only, ambiguity 1) |
| FE-19 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | … and when the form is submitted: every control that is not valid, by the first `invalid` event; a click, Enter in a field, Enter on the button, `requestSubmit()`. | when.html: "a submission shows every message at once and moves focus to the first", "requestSubmit() shows the message", "moving through empty required fields with the Tab key shows nothing, and Enter on the submit button shows every message"; submission.html: the 8 subtests "submitting shows the message of a ${name}, and it goes once the control is valid", "pressing Enter in a field submits the form and shows every message", "when a form is submitted, the messages show before the invalid events fire", "form.submit() shows nothing, and requestSubmit() does" | automated + testdriver | covered |
| FE-20 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Has a problem to report, 3b: "or its report requested is true": `reportValidity()` on the control, its form, or `ElementInternals`. | when.html: "reportValidity() on the control shows the message", "reportValidity() on the form shows the message"; report-validity.html: the 5 subtests "reportValidity() shows the message of a ${name} and leaves :user-invalid as it is; checkValidity() shows nothing", "form.reportValidity() shows every message, not only that of the control that gets the focus", "fieldset.reportValidity() shows no message for the controls in it" | automated | covered |
| FE-21 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Once either is true, it stays so: a message that went away comes back when the value is not valid again, while typing too. | when.html: "a message that went away comes back while the user is typing, if the value is not valid again"; report-validity.html: "once reported, a control shows its message again whenever it stops being valid", "moving a reported control and its message keeps the message" | automated + testdriver | covered (an open issue in the spec; the subtests follow the text today) |
| FE-71 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | "Every submittable element has a user validity here, including a `button` and a form-associated custom element." Submitting sets it to true for all of them, checked or not and canceled or not, and a reset to false. | submission.html: the 2 subtests "the message of a ${name} shows after a submission also when its invalid event is canceled, and goes with a reset", "novalidate: a submission shows the messages of a button and a custom element too"; reset.html: the 5 subtests "resetting the form hides the message of a ${name} that is still not valid" | testdriver + automated | covered |
| FE-72 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | "This doesn't change what `:user-invalid` matches." | submission.html: the 2 subtests "the message of a ${name} shows after a submission also when its invalid event is canceled, and goes with a reset", "a form-associated custom element shows its message after a submission although :user-invalid never matches it" | testdriver + automated | covered |
| FE-22 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: if a press moved focus out of the control, it "must not begin to have a problem to report until the pointer is released or canceled and any `click` event that results from that press or tap has been dispatched". With a mouse. | pointer.html: "the message is not showing in any event of the click that leaves the field, the click event included", "the message waits as long as the pointer is held down", "the message waits when the press is on something that can't be focused", "the message shows when the pointer is released somewhere else and the button is not clicked"; when.html: "a message does not move a button out from under the pointer" | testdriver | covered (a tap is FE-73, a canceled pointer FE-74) |
| FE-73 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: the same for a tap, where the focus moves after the finger is lifted. | pointer.html: "after a tap that leaves the field, the message waits for the click event, which comes after the finger is lifted", "tapping the submit button straight from a field submits the form, although the message would have moved the button" | testdriver | covered (touch input) |
| FE-74 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: "If no `click` event follows, the wait ends when the pointer is released or canceled." | pointer.html: "the message shows when the pointer is released somewhere else and the button is not clicked", "the wait ends when the pointer is canceled, because the press turned into a drag" | testdriver | covered |
| FE-75 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: the wait includes the `click` event's "activation behavior". | pointer.html: "the message waits for the activation behavior of the click too, such as a submission" | testdriver | covered |
| FE-23 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: "unless its report requested is true". | pointer.html: "reportValidity() shows the message at once, even while the pointer is pressed" | testdriver | covered |
| FE-24 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: only a control that would "begin to" have a problem waits. A message that shows already stays. | pointer.html: "a message that is showing stays while the user presses somewhere else" | testdriver | covered |
| FE-25 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Pointer: only when it is "because a press or a tap moved focus out of the control", and for each such control, whatever shows already. | pointer.html: "leaving the field with the Tab key shows the message even if a pointer happens to be pressed", "clicking the next field shows the message of the one before, and the wait ends with the click", "a message waits for the click also when the message of another control is showing" | testdriver | covered |
| FE-26 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Note: the click on a submit button straight from the field is not lost. | pointer.html: "clicking the submit button straight from a field submits the form, although the message would have moved the button", "clicking the next field shows the message of the one before, and the wait ends with the click"; when.html: "a message does not move a button out from under the pointer" | testdriver | covered (derived) |
| FE-27 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | "A page that has just loaded shows no messages, and neither does tabbing through an empty required field." | when.html: "nothing shows on load, or when an untouched field loses focus", "a control that is not valid in the markup shows no message until it is reported", "moving through empty required fields with the Tab key shows nothing, and Enter on the submit button shows every message" | automated + testdriver | covered |
| FE-28 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Note: the message and `:user-invalid` "come and go together", except after `reportValidity()`, which "does not make `:user-invalid` match", and for buttons and custom elements (FE-72). | when.html: "after what the user does, the message and :user-invalid come and go together"; submission.html: "a form-associated custom element shows its message after a submission although :user-invalid never matches it"; report-validity.html: the 5 subtests "reportValidity() shows the message of a ${name} and leaves :user-invalid as it is; …" | automated + testdriver | covered (derived from HTML) |
| FE-29 | [#when](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#when) | Note: "`checkValidity()` only asks a question, and shows nothing." | when.html: "checkValidity() shows nothing"; report-validity.html: the 5 subtests "reportValidity() shows the message of a ${name} …; checkValidity() shows nothing" | automated | covered |
| FE-30 | [#which](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#which) | Find the reporting element: the first `fielderror` in tree order whose reported control is the control and that matches the problems. | which.html: "the first element that matches a problem shows, and only that one", "the order in the document is the order of importance", "the first element in tree order shows, wherever it is displayed, and also before its control" | automated + testdriver | covered |
| FE-31 | [#which](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#which) | Nothing in the algorithm skips an element that the author hides. | which.html: "an element that the author hides still counts as the one that shows, and the next one does not take over"; focus.html: "a fielderror in a hidden section reports but is not rendered" | automated + testdriver | covered (derived) |
| FE-32 | [#which](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#which) | "At most one `fielderror` element is reporting for each control", and each control has its own. | which.html: "at most one element shows for each control, and changing for changes both controls" | automated | covered |
| FE-33 | [#which](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#which) | It holds "while" the conditions do: every change of the control, the element, IDs, or the tree is followed. | live-updates.html: the 26 subtests "the message follows a change of ${name} at once" and the 26 "… by the next frame"; which.html: "the element follows its for attribute", "inserting or moving an element changes which one shows" | automated | covered |
| FE-34 | [#which](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#which) | An element reports by its tree, whether or not that tree is in the document. | trees.html: "an element reports in a tree that is not in the document" | automated | covered (derived) |
| FE-35 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | Has its own message: "an element child, or a text node child that is not only ASCII whitespace". Comments, and white space alone, don't count. | what.html: "an element with contents shows those", the 6 subtests "${name} is a message of the element's own", "an element with only white space and comments shows the browser's message, and its nodes do not change" | automated | covered |
| FE-36 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | "[O]therwise, it shows its reported control's browser message", what `validationMessage` returns, custom messages included, as it is now. | what.html: "an empty element shows validationMessage, and follows setCustomValidity()", "the browser's message follows when one problem turns into another while the control stays invalid", "an empty element shows the message that a custom element gives setValidity()", "the browser's message is validationMessage alone, without the title of the control"; reftests/browser-message.html | automated | covered |
| FE-37 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | "The browser message is not added to the document." | what.html: "showing the browser's message changes nothing in the document" | automated | covered |
| FE-38 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | Child nodes are assigned to the slot "only when it has its own message": white space in the element is not displayed beside the browser message. | what.html: "white space in the element is not displayed with the browser's message, even with white-space: pre" | automated | covered |
| FE-39 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | It is "as if the element had a user agent shadow tree": the author's `::before` and `::after` show around the message, and the element's styles apply to it. | what.html: "the author's ::before and ::after show with the browser's message"; reftests/browser-message.html | automated | covered (derived) |
| FE-40 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | The choice follows changes to the contents. | what.html: "changing the contents of a message that shows switches between its own and the browser's at once" | automated | covered |
| FE-41 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | The fallback content is a `span` element with "`dir=auto`". It is inline, so the message starts from the side that the element's own direction gives, and an element's own contents don't get `dir=auto`. | reftests/browser-message-direction.html | automated | covered |
| FE-42 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | The `span` element's language "is that of the browser message if the user agent wrote it". | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 9 | manual | partly: script can't see into the user agent shadow tree or tell the message's language |
| FE-81 | [#what](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#what) | … "and the reported control's if the page did, as with `setCustomValidity()`". | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 10 | manual | partly: as above |
| FE-43 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 1: report requested is set "for each control that is about to be reported", not only the one that gets the focus or a bubble, and also when it can't be focused. | report-validity.html: "form.reportValidity() shows every message, not only that of the control that gets the focus", "reportValidity() on a control that is not rendered shows its message", "a fielderror element that is inserted after the report shows", "form.reportValidity() shows the messages in a form with novalidate", "reportValidity() on a control that is not connected counts when the control is put in the document"; submission.html: "the message of a control that is not rendered shows after a submission" | automated + testdriver | covered |
| FE-44 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 1: only controls "whose `invalid` event was not canceled". Nothing in it sets report requested to false. | when.html: "canceling the invalid event stops the report of reportValidity(), not of a submission"; report-validity.html: "with form.reportValidity(), canceling the invalid event of one control stops the message of that control only", "with reportValidity(), a control's message is not showing yet in its own invalid event", "a later report that is canceled doesn't hide the message", "reportValidity() on a control that is valid doesn't undo an earlier report"; submission.html: "canceling every invalid event of a submission leaves the messages and stops the focus change" | automated | covered |
| FE-76 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 1 "is one step for all of them, after the last `invalid` event has been fired". | report-validity.html: "with form.reportValidity(), no message shows before the last invalid event, also not that of an earlier control" | automated | covered |
| FE-45 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 3: no message of the browser's own for a control whose `fielderror` element is "reporting and visibly rendered". | [manual/bubble-manual.html](manual/bubble-manual.html) steps 1, 5, and 6; native demo, by eye | manual | partly: neither script nor testdriver can see the bubble |
| FE-46 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 3, the other side: a control with no such element, one with `display: none` or `visibility: hidden`, or one for another kind of problem, gets the bubble as before. | [manual/bubble-manual.html](manual/bubble-manual.html) steps 2 to 5; native demo, by eye | manual | partly: as above |
| FE-77 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 2: "Update style and layout, so that the elements that are now reporting have their boxes", before the choice in step 3. | [manual/bubble-manual.html](manual/bubble-manual.html) steps 1 and 6 | manual | partly: only the missing bubble shows it |
| FE-78 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | Step 3: "For a radio button, this includes a `fielderror` element whose reported control is another button in the same radio button group." | [manual/bubble-manual.html](manual/bubble-manual.html) step 7; native demo, by eye | manual | partly: as FE-45 |
| FE-47 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | "The user agent still moves focus to a control with a problem, and still blocks the submission." | when.html: "a submission shows every message at once and moves focus to the first"; focus.html: "a control without a fielderror still gets the focus", "a control with a message still gets the focus after a submission"; submission.html: "a submission moves the focus past a control with a message that can't be focused" | testdriver | covered (which control is ambiguity 2: subtests that are older than this list expect the first) |
| FE-48 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | "When it scrolls that control into view, it should bring the control's reporting `fielderror` element into view too, if both fit." | focus.html: "scrolling a reported control into view brings its message into view too" | automated | covered (a "should") |
| FE-49 | [#bubble](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#bubble) | "When a `form` is reset, set report requested to false for each submittable element whose form owner is the form. This includes a `button`": the reset form's own controls only; not when the reset is canceled. | when.html: "a form reset hides the message"; reset.html: all 8 subtests | automated + testdriver | covered |
| FE-50 | [#the-reported-pseudo-class](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-reported-pseudo-class) | "`:reported` … matches a `fielderror` element that is reporting", and nothing else. | rendering.html: ":reported is a valid selector", "the default style sheet hides the element until it reports", ":reported in the selector APIs, and only as a pseudo-class without arguments", "an element named fielderror in another namespace is not a fielderror element" | automated | covered |
| FE-51 | [#the-reported-pseudo-class](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-reported-pseudo-class) | Styles that depend on it follow at once: siblings, `:has()`, descendants. | rendering.html: ":reported works in sibling, :has(), :is() and descendant selectors, and the styles follow at once" | automated | covered (derived) |
| FE-52 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#default-style-sheet) | `fielderror { display: block; }` and `fielderror:not(:reported) { display: none; }`, in the user agent style sheet. | rendering.html: "the default style sheet hides the element until it reports", "an author rule for display with no specificity shows messages that are not reporting, and revert hides them", "author rules win, and can use :reported" | automated | covered |
| FE-53 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#default-style-sheet) | "The user agent's colors must have a contrast of at least 4.5:1 with the `Canvas` color." | rendering.html: "the default color has a contrast of at least 4.5:1 with Canvas, in light and dark color schemes" | automated | covered |
| FE-54 | [#example-reserve-space](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#example-reserve-space) | The style sheet that keeps room for a message. | rendering.html: "the style sheet in the spec that keeps room for a message" | automated | covered (derived) |
| FE-55 | [#the-dom-interface](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-dom-interface) | `HTMLFieldErrorElement : HTMLElement`, exposed on `Window`, with `[HTMLConstructor]`. | idl.html: "fielderror elements are HTMLFieldErrorElement objects", "the interface has the attributes the spec gives it, with control read-only", "the interface can be extended, and its setters run custom element reactions" | automated | covered |
| FE-56 | [#the-dom-interface](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-dom-interface) | `htmlFor` and `match` reflect, with `[CEReactions]`. | idl.html: "htmlFor and match reflect their attributes", "htmlFor and match convert any value to a string", "the interface can be extended, and its setters run custom element reactions" | automated | covered |
| FE-57 | [#the-dom-interface](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#the-dom-interface) | `control` is read-only and returns the reported control. | idl.html: the 4 subtests about control, "the interface has the attributes the spec gives it, with control read-only" | automated | covered |
| FE-58 | [#other-features](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#other-features) | Derived: `novalidate` and `formnovalidate`: the form submits without checks, and messages still appear, because `:user-invalid` still matches. | submission.html: "novalidate: the form still submits, and a control that is not valid shows its message if the page stays", "formnovalidate: the form still submits, …", "novalidate: a message still shows when the user leaves a field that is not valid" | testdriver | covered (derived; an open issue in the spec) |
| FE-59 | [#other-features](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#other-features) | Derived: radio buttons: "`for` can name any one of them. After a submission the message shows once." | when.html: "one message works for a group of radio buttons"; submission.html: "a message for the last radio button of a group, without a required attribute of its own, shows and goes with the group" | testdriver | covered (derived); the bubble is FE-78 |
| FE-60 | [#intro](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#intro) | Derived: "A form with `fielderror` elements accepts and blocks exactly the same values as one without them." | submission.html: the 8 subtests "submitting shows the message of a ${name}, …" | testdriver | covered (derived) |
| FE-61 | [#older-browsers](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#older-browsers) | Derived: the two feature tests, `@supports not selector(:reported)` and `"HTMLFieldErrorElement" in window`. | rendering.html: "the @supports rule for browsers without support does not apply"; idl.html: "fielderror elements are HTMLFieldErrorElement objects" | automated | covered (derived) |
| FE-62 | [#changes-to-html](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#changes-to-html) | Editorial changes to the HTML Standard. | — | — | untestable: editorial; the observable parts are the rows above |
| FE-79 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | "The `fielderror` element has no role of its own (`generic`), and is not a live region." | accessibility.html: "the element has no role of its own" | testdriver | covered |
| FE-63 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | The message's text is added "to the end of its reported control's accessible description, after any text from `aria-describedby`", while "reporting and visibly rendered". | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) steps 1, 2, 4, and 5; accessibility.html: "a message is not part of its control's name" | manual + testdriver | partly: testdriver has only the computed role and label |
| FE-80 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | … "unless that attribute already names the element". The author's attribute stays as it is. | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 6; accessibility.html: "an aria-describedby attribute that names the message already is not changed" | manual + automated | partly: script sees the attribute, not the description |
| FE-64 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | The user agent "must expose the control as invalid … An author's own `aria-invalid` attribute wins." | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) steps 1 and 3 | manual | partly: no command reads the invalid state |
| FE-82 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | "If the control is a radio button, the user agent must do both for every button in its radio button group". | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 11 | manual | partly: as FE-63 and FE-64 |
| FE-65 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | Derived: the user agent does this without changing the control's ARIA attributes. | accessibility.html: "the control's ARIA attributes are not changed while its message shows" | automated | covered (derived) |
| FE-66 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | "The user agent should announce the message politely, after it has announced the newly focused element." | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 8 | manual | partly: speech has no API |
| FE-67 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | After a submission, it "should not announce the messages a second time". | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 7 | manual | partly: speech has no API |
| FE-68 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | `aria-errormessage`: "User agents may expose that relation as well." | — | — | untestable: a "may", and either is right |
| FE-69 | [#a11y](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#a11y) | Advice to authors, and that messages grow with text size and zoom and have no time limit. | — | — | untestable: advice, and consequences of ordinary rendering |
| FE-70 | [#security-privacy](https://arronei.github.io/HTML-Additions/fielderror-element/spec/#security-privacy) | "The element shows the page nothing new"; servers must still check. | — | — | untestable: a rationale, and a requirement on servers |

## Subtests that pass in a browser without the feature

`node tools/run-tests.mjs --baseline fielderror-element`, run in a stock Chromium, fails if any subtest passes that
isn't in [baseline-passes.json](baseline-passes.json), or a listed one fails.

The four listed are the subtests of parsing.html: the spec leaves the parser as it is, so they must pass with and
without the feature.

Every other subtest that checks that nothing shows, or that nothing changes, first shows in the same subtest that
`:reported` works, or does so afterwards.

## Changes to existing subtests (needs owner approval)

"Existing" means in the repository before the pass of 2026-12-23. No existing assertion was removed, loosened, or reworded, and no
subtest was renamed. No existing subtest contradicts the amended spec, though two decide something it leaves open (ambiguity 2).

| Subtest or page | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| when.html: "a message does not move a button out from under the pointer" | Its `mouseup` listener called `matches(':reported')`. Without the feature that threw outside the subtest, so the whole file ended with a harness error. | Asserts first, before typing, that the message isn't showing. Without the feature that assertion throws, and only this subtest fails. | A failure has to be the subtest's own. The new assertion is the spec's "initially false" (#when), so this is stricter. |
| what.html, all subtests | The page's default font. | The page names its fonts (`Arial, "Liberation Sans", …`). | The subtests compare the width of the message with the width of the same text elsewhere, and the message's language "is that of the browser message if the user agent wrote it" (#what), which can choose another generic font.<br><br>Without this a correct browser in, say, Japanese could fail. No assertion changed. |
| manual/bubble-manual.html | Three forms and a list of screen reader steps, which loaded the polyfill in a browser without the feature. No Pass or Fail. | The same three forms as steps 1 to 3, four more, Pass and Fail buttons, and a check by script that unlocks them. It loads the polyfill only with `?polyfill`. The screen reader steps moved to manual/assistive-technology-manual.html. | In a browser without the feature, form 3 looks right, because it always gets a bubble. |

## Polyfill differences found by the subtests

45 subtests are in [the polyfill's expected-failures.json](../polyfill/expected-failures.json), and 2 in
[varying-results.json](../polyfill/varying-results.json), which the runner accepts either way. **None is a limit of
script:** a scratch version of the polyfill passes every one, by wrapping more platform APIs.

For `display: revert` that version only recognizes an inline style that says so, which is enough for the subtest. A
full answer means reading every style sheet, as other polyfills do. The numbers are the differences in [the polyfill's
README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

Polyfill gaps (possible, not done), 40:

- live-updates.html, the 21 "at once" subtests in the list, and what.html "changing the contents of a message that shows
  switches between its own and the browser's at once": the polyfill hears of these changes from a `MutationObserver`, a
  microtask late (difference 8). It could bring itself up to date whenever style or geometry is read. All 26 "by the next
  frame" subtests pass.
- trees.html, all 5, and idl.html "control is looked up in the element's tree also when that tree is not in the document": shadow
  trees aren't watched, and neither are trees that aren't in the document, where the elements don't get their interface either
  (difference 7).
- submission.html, the 2 subtests "the message of a ${name} shows after a submission also when its invalid event is canceled, …" and
  "novalidate: a submission shows the messages of a button and a custom element too": it takes the user validity from `:user-invalid`,
  which doesn't match those (difference 15).
- pointer.html "after a tap that leaves the field, …" and "tapping the submit button straight from a field …": the wait is over
  before the focus moves (difference 16). These 2 vary: the wait ends in a timer after `pointerup`, and in about 1 run of 15 the browser moves
  the focus before that timer.
- what.html "showing the browser's message changes nothing in the document" and accessibility.html "the control's ARIA
  attributes are not changed while its message shows": it writes attributes (difference 2), which it could hide from the page.
- what.html "the author's ::before and ::after show with the browser's message": the message is the `::before` box (difference 1).
- what.html "white space in the element is not displayed with the browser's message, even with white-space: pre" (difference 9).
- reftests/browser-message-direction.html: the message is isolated, but takes the direction of the page. `unicode-bidi:
  plaintext` would do (difference 1).
- idl.html "the interface can be extended, …" (difference 10).
- rendering.html "an author rule for display with no specificity …, and revert hides them": the first half passes; `revert` goes past the
  polyfill's style sheet, which is an author one (difference 11).

Polyfill bugs (it does the wrong thing), 7:

- pointer.html "leaving the field with the Tab key shows the message even if a pointer happens to be pressed": every message
  waits while any pointer is pressed (difference 12).
- submission.html "a submission moves the focus past a control with a message that can't be focused": it tries to focus the first control,
  whether or not it can (difference 13).
- rendering.html "an element named fielderror in another namespace is not a fielderror element" and ":reported in the selector APIs, …"
  (`:REPORTED` in capitals isn't recognized), and idl.html "the parser and every way to create an element make HTMLFieldErrorElement
  objects, …" (`createElementNS()`) (differences 10 and 14).
- report-validity.html "with form.reportValidity(), no message shows before the last invalid event, …": each message shows right after its
  own event (difference 17).
- accessibility.html "an aria-describedby attribute that names the message already is not changed": it adds the ID again, and then removes
  the author's own reference with it (difference 2).

## Open issues that the tests take a side on

The spec's open issues are open. The tests follow what the normative text says today, so these subtests change if an issue is
settled another way. No subtest depends on the other two, "The CSS that explains it" and "An empty message for a custom element":

| Open issue | Subtests that would change |
| --- | --- |
| `reportValidity()` and `:user-invalid` | report-validity.html, the 5 subtests that end "leaves :user-invalid as it is; checkValidity() shows nothing" |
| `novalidate` | submission.html, the 3 subtests about `novalidate` and `formnovalidate` |
| Coming back while typing | when.html "a message that went away comes back while the user is typing, …" and, partly, report-validity.html "once reported, a control shows its message again whenever it stops being valid" and "reportValidity() on a control that is valid doesn't undo an earlier report" |
| Groups of controls | idl.html "control is any submittable element, …" (`fieldset` in "control is the first element with the ID, if it is submittable") |
| Names | all of them |
| The language of the browser message | reftests/browser-message.html and the widths in what.html stay right, because they compare with `validationMessage`. Step 9 of manual/assistive-technology-manual.html would change |
| Layout shift | pointer.html, all but "leaving the field with the Tab key shows the message even if a pointer happens to be pressed", and when.html "a message does not move a button out from under the pointer", if the wait is replaced; rendering.html "the style sheet in the spec that keeps room for a message" |
| Shadow trees | trees.html "a message never shows for a control in another tree, slotted or not" and "the same ID inside and outside a shadow tree names two controls", and idl.html "control is looked up in the element's own tree" |

## Ambiguities and possible problems in the spec

For the editor. **Owner** marks the ones that are a choice about behavior, which only the spec's owner can make. The others follow
from what the spec already says it wants, and need words. HTML was checked in the HTML Standard's source as of 2026-12-23.

The first pass listed 15.

The spec's amendment settled 12 of them:

- a tap, a canceled pointer, and the end of the wait (#when)
- the user validity of every submittable element (#when)
- the `span` element and its language (#what)
- when report requested is set, the style update before the bubble is decided, radio button groups, visibility, and
  the reset of a `button` (#bubble)
- the role and a message that `aria-describedby` names already (#a11y).

One became part of the open issue "Coming back while typing". Numbers 1 and 2 below are the two that are left.

Five more came up while the tests were changed for the amendment, and the spec settles them too: the description of
the other radio buttons in a group (#a11y), `display: contents` (#bubble), a tap that never clicks (#when), and two
about user validity (#when, #changes-to-html).

1. **HTML doesn't say when `textarea`, checkboxes, and radio buttons get user validity,** other than at a submission:
   the focus update steps set it for an `input` without an activation behavior. Browsers set it for all of them.

   "After the user changes the control's value and leaves it" is a promise HTML doesn't fully keep. It is a gap in
   HTML. The tests leave only text inputs, and check the others by submitting.
2. **Owner: which control gets the focus and the bubble.** HTML says "at least one of the elements" and "may focus
   one". #example-mixed has the first control get both.

   If the first control has a message and a later one has none, browsers would focus the first, and nothing says that
   the later one has a problem until the next submission.

   Recommended: "The user agent should move focus to the first of them that is focusable, and show its own message
   only for that control, unless [the rule in step 3]".

   The new subtests accept any control with a problem; two older ones expect the first: when.html "a submission shows
   every message at once and moves focus to the first" and focus.html "a control without a fielderror still gets the
   focus". <!-- {% endraw %} -->
