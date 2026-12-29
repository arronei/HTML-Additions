# The confirm attribute: requirements and tests

Every testable requirement in the [Confirm Attribute
spec](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/), section by section, with the subtests that
check it.

It covers explicit "must" and "should" statements and the requirements the spec states as plain declaratives: where
the attribute applies, the IDL, the events, the prompt and its algorithms, the changes to the button, input,
hyperlink, and form submission steps, `::confirm` and its user agent style sheet, the accessibility mappings, and the
security answers.

Rows marked "derived" follow from the normative text and the specs it calls into (HTML, DOM, WebIDL, CSS) rather than
from a sentence of their own.

The introduction, the examples, the "For later" and alternate proposals sections, and the open issues are
non-normative and aren't rows, except where #other-features restates a normative rule (those rows say so).

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real clicks and key presses through testdriver.js, run by `tools/run-tests.mjs`; the prompt isn't in
  the DOM, so the tests answer it with keys: focus starts on Cancel, so Enter declines, Tab then Enter confirms, and
  Esc declines)
- **reftest** (screenshots compared by `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

A subtest that checks that something didn't happen first proves, in the same subtest, that the feature is there: a
control element asks, or `assert_prompt_open()` in [resources/helpers.js](resources/helpers.js) finds the page inert,
as the spec makes it while a prompt is open.

Summary: 92 requirements.

- **68 covered** (two of them by no-regression guards)
- **0 proxy**
- **17 partly** (what the prompt shows, its labels, its look, the default backdrop's color, its accessibility
  mappings, the context menu, close requests other than Esc, and a download itself have no web-exposed or WebDriver
  API, so those parts are manual; a sample of the properties that apply to
  `::confirm` and its parts, and of the pseudo-classes that can follow the parts)
- **0 gaps**
- **7 untestable** (translation tools, editorial changes to other specs, authoring and server advice, statements about
  the design or other user agents, and a branch with no observable difference)

Before this work the tests had 45 subtests in 6 files. In stock Chromium, 6 passed without the feature, and
new-tab.html followed its link in the test's own tab (the key that declines a prompt pressed Enter on the focused
link), which ended the run, so `--baseline` never finished.

Now there are 119 subtests in 10 files and a reftest, and only 2, deliberate guards, pass without the feature; `node
tools/run-tests.mjs --baseline confirm-attribute` runs to the end and exits 0. With the polyfill, 96 pass; the 23
expected failures are [below](#polyfill-results).

Subtest names are quoted exactly; names built in a loop are shown with the loop's variable, such as
"${iface}.confirmMessage reflects the confirm content attribute". "(guard)" marks a subtest in
[baseline-passes.json](baseline-passes.json). Spec links are relative to
https://arronei.github.io/HTML-Additions/confirm-attribute/spec/.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| CA-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | `confirm` is a content attribute on `button`, `input`, `a`, and `area`; "Its value is text." | idl.html: "${iface}.confirmMessage reflects the confirm content attribute" (4) | automated | covered |
| CA-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | "Line breaks in it are kept when it is shown." | idl.html: "${iface}.confirmMessage reflects the confirm content attribute" (the value keeps its `\n`); [manual/prompt-manual.html](manual/prompt-manual.html) step 1; native demo: "The message keeps its line breaks, and the confirm button repeats the element’s name" | automated + manual | partly: how the message is shown has no API |
| CA-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | The attribute applies to every `button` element: submit, reset, and button types. | submit.html (submit), actions.html: "a reset button resets only after the user confirms", "a button with no action of its own asks, and fires confirm or decline" | testdriver | covered |
| CA-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | It applies to `input` elements in the Submit Button, Image Button, Reset Button, and Button states. | submit.html: "input type=submit and type=image ask too", "submit buttons with no form owner ask too"; actions.html: "a reset button resets only after the user confirms" (`input type=reset`), "a button with no action of its own asks, and fires confirm or decline" (`input type=button`) | testdriver | covered |
| CA-5 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | It applies to `a` and `area` elements that have an `href` attribute. | actions.html: "a link is followed only after the user confirms"; applies.html: "an area element with an href asks before it is followed" | testdriver | covered |
| CA-6 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute), [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | "On any other element it has no effect": `a` and `area` without `href`; inputs in other states (checkbox, radio, text, including through implicit submission); `summary`, `div`. | applies.html: "a and area elements without an href don't ask", "inputs in the Checkbox, Radio Button, and Text states don't ask", "the attribute on a text field doesn't make implicit submission ask", "the attribute has no effect on other elements, such as summary and div"; actions.html: "checkboxes and disabled buttons don't ask" | testdriver | covered |
| CA-7 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | An element needs confirmation if the attribute applies and its value "is not the empty string": an empty value doesn't ask, for every kind of action; a value of only white space does. | submit.html: "an empty attribute doesn't ask"; applies.html: "an empty attribute doesn't ask on reset, command, link, and popover target elements", "a value that is only white space asks" | testdriver | covered |
| CA-8 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | The action is what activation does today: submit, reset, a `commandfor` command (custom and built-in), a `popovertarget` popover, following the hyperlink; "While the user agent asks for confirmation, the action waits." | actions.html: "a reset button resets only after the user confirms", "a custom command fires only after the user confirms", "a built-in command runs only after the user confirms", "a popover target button shows or hides the popover only after the user confirms", "a link is followed only after the user confirms"; submit.html: "declining fires decline at the button and doesn't submit" | testdriver | covered |
| CA-9 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute), [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | The action includes downloading the hyperlink when the link has `download` or the user prefers to download. | actions.html: "a link with a download attribute asks, and declining fires decline" | testdriver | partly: the subtest checks that a `download` link asks and that declining downloads and follows nothing; a download after the user confirms has no web-exposed result to wait for, and neither has the user's preference to download |
| CA-10 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | A `button` or `input` with none of these actions "still asks", and script can listen for `confirm`. | actions.html: "a button with no action of its own asks, and fires confirm or decline"; submit.html: "submit buttons with no form owner ask too" | testdriver | covered |
| CA-11 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-content-attribute) | Note: the attribute holds back the action, not `click`; click listeners run before the prompt shows, and canceling `click` stops the prompt. | actions.html: "click listeners run before the prompt shows", "a canceled click on a reset button, a command button, or a link doesn't ask, and nothing runs", "a link is followed only after the user confirms" (one click per activation); submit.html: "a canceled click doesn't ask" | testdriver | covered |
| CA-12 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes) | `confirmMessage` on HTMLButtonElement, HTMLInputElement, HTMLAnchorElement, and HTMLAreaElement "must reflect" `confirm`: a DOMString accessor, read as it is, set with WebIDL's conversion; on every element of those interfaces, whether or not the attribute applies. | idl.html: "${iface}.confirmMessage reflects the confirm content attribute" (4), "${iface}.confirmMessage is a DOMString accessor that converts values and returns them as they are" (4), "confirmMessage reflects whether or not the attribute applies to the element" | automated | covered |
| CA-13 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes) | The setter is `[CEReactions]`. | idl.html: "the confirmMessage setter runs custom element reactions" | automated | covered |
| CA-14 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes) | Derived: only those four interfaces get `confirmMessage`. | idl.html: "confirmMessage is only on button, input, a, and area elements", "other elements have no confirmMessage, and buttons have no confirm property" (guard) | automated | covered |
| CA-15 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes) | `onconfirm` and `ondecline` are event handler IDL attributes on GlobalEventHandlers: HTML, SVG, and MathML elements, the document, and the window. | idl.html: "onconfirm is an event handler IDL attribute on GlobalEventHandlers", "ondecline is an event handler IDL attribute on GlobalEventHandlers", "onconfirm and ondecline are on SVG and MathML elements too, through GlobalEventHandlers", "the handlers on the body, the document, and the window hear bubbling events" | automated | covered |
| CA-16 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes), [#changes-to-html](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-to-html) | Derived: as members of GlobalEventHandlers, they are event handler content attributes on HTML elements too. | idl.html: "on${type} is an event handler content attribute on HTML elements" (2); events.html: "onconfirm and ondecline content attributes run when the user answers" | automated + testdriver | covered |
| CA-17 | [#the-idl-attributes](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-idl-attributes) | Note: there is no `confirm` IDL attribute, so inline handlers still reach `window.confirm()`. | idl.html: "other elements have no confirmMessage, and buttons have no confirm property" (guard), "inline event handlers on a button still reach window.confirm()" (guard) | automated | covered (guards) |
| CA-18 | [#events](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#events) | When the user answers, the user agent fires `confirm` or `decline` at the element, one event per answer. | events.html: every subtest (the `answer()` helper counts them); submit.html, actions.html: the recorded event lists | testdriver | covered |
| CA-19 | [#events](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#events) | "Both bubble, and neither can be canceled." | actions.html: "declining fires decline, which bubbles, and never cancel", "confirm bubbles and can't be canceled"; events.html: "decline bubbles and can't be canceled", "confirm and decline bubble to the document and the window" | testdriver | covered |
| CA-20 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt) | Derived from "fire an event": a plain `Event`, not composed, targeted at the element, and trusted. | events.html: "confirm and decline are plain Event objects that aren't composed, fired at the element", "confirm and decline are trusted events" | testdriver | covered |
| CA-21 | [#events](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#events) | `confirm` "fires just before the action runs, so listeners see the page as it was before the action". | events.html: "confirm fires just before the action runs, so its listeners see the page as it was"; submit.html, actions.html: `confirm` before `submit`, `reset`, `command` in the recorded lists | testdriver | covered |
| CA-22 | [#events](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#events) | `decline`: the user declined by the cancel button, Esc, "or another close request"; the action doesn't run. | prompt.html: "focus starts on the cancel button, so Enter declines", "Esc declines", "Space declines, because focus starts on the cancel button"; [manual/prompt-manual.html](manual/prompt-manual.html) step 5 | testdriver + manual | partly: close requests other than Esc (the Android back gesture) have no WebDriver input |
| CA-23 | [#events](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#events), [#other-features](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#other-features) | `decline` "isn't the `cancel` event": a `cancel` listener on a `dialog` doesn't hear a declined prompt from a button inside it. | actions.html: "declining fires decline, which bubbles, and never cancel"; events.html: "declining the prompt of a button in a modal dialog doesn't cancel or close the dialog" | testdriver | covered |
| CA-24 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | Each element has a confirm prompt, initially null; one element's prompt doesn't stop another element's. | changes.html: "two open prompts that can no longer ask both close as declined", "prompts that can no longer ask close in tree order" (two prompts open at once) | testdriver | covered |
| CA-25 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | An open prompt is "a modal box in the top layer" holding the message, a cancel button, and a confirm button, "in an order the user agent chooses". | reftests/backdrop.html (top layer, over the page); [manual/prompt-manual.html](manual/prompt-manual.html) steps 1, 4; native demo: "The message keeps its line breaks, and the confirm button repeats the element’s name" | reftest + manual | partly: its contents have no API; the order is the user agent's choice |
| CA-26 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | The message is "the element's `confirm` attribute value when the prompt opened". | [manual/prompt-manual.html](manual/prompt-manual.html) steps 1, 3; native demo: "Changing the question while the prompt is open keeps the prompt and its first question" | manual | partly: no API reads the message |
| CA-27 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | The cancel button is "labeled with a localized string for 'Cancel'". | [manual/prompt-manual.html](manual/prompt-manual.html) step 1 | manual | partly: no API |
| CA-28 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt), [#a11y](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#a11y) | The confirm button is labeled with the element's accessible name (`aria-label`, `aria-labelledby`, an input's value, an image's `alt`), or a localized "OK" if that is empty. | [manual/prompt-manual.html](manual/prompt-manual.html) steps 1, 2; [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 3; native demo: "The message keeps its line breaks, and the confirm button repeats the element’s name" | manual | partly: no API |
| CA-29 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | While the prompt is open, "the rest of the element's node document is inert, as it is under a modal dialog": no clicks, no focus. | prompt.html: "the rest of the page is inert while the prompt is open", "the page is inert to focus while the prompt is open, and not after it closes"; `assert_prompt_open()` in most subtests | testdriver | covered |
| CA-30 | [#the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-confirm-prompt) | "Script keeps running; showing the prompt doesn't block it." | prompt.html: "script keeps running while the prompt is open" | testdriver | covered |
| CA-31 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | Step 1: an element that doesn't need confirmation runs its action at once. | submit.html: "an empty attribute doesn't ask"; applies.html: "an empty attribute doesn't ask on reset, command, link, and popover target elements" | testdriver | covered |
| CA-32 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | Step 2: if the element's prompt is open, return: no second prompt, and one answer runs the action once. | prompt.html: "activating the element again while its prompt is open doesn't open another"; submit.html: "submitting again while the prompt is open doesn't open a second prompt or submit twice" | testdriver | covered |
| CA-33 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | Steps 3–4: show the prompt and remember the element that was focused before it, as a modal dialog does (not necessarily the element). | prompt.html: "focus moves into the prompt, and back to the element when it closes", "focus goes back to the element that had it before the prompt opened" | testdriver | covered |
| CA-34 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps), [#a11y](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#a11y) | Step 5: focus starts on the cancel button, so Enter and Space decline. | prompt.html: "focus starts on the cancel button, so Enter declines", "Space declines, because focus starts on the cancel button", "Tab, then Enter, confirms" | testdriver | covered |
| CA-35 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | Activating the confirm button closes the prompt with true. | prompt.html: "Tab, then Enter, confirms", and every subtest that confirms | testdriver | covered |
| CA-36 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | "… or with false if element can no longer ask" at the moment the user activates the confirm button. | changes.html: "activating the confirm button of an element that can no longer ask declines" (the element has its attribute at each rendering update, so the prompt stays, and lacks it in between, when the keys arrive), "after the prompt closes this way, the keys that would have confirmed do nothing" | testdriver | covered (assumes the check of #changes-while-open runs after animation frame callbacks: ambiguity 10) |
| CA-37 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | The cancel button or a close request closes the prompt with false. | prompt.html: "focus starts on the cancel button, so Enter declines", "Esc declines" | testdriver | covered |
| CA-38 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt) | Steps 1–3: set the prompt to null, remove it from the top layer, stop making the document inert, and move focus back, all before the answer's event fires in steps 4–5. | prompt.html: "the page is inert to focus while the prompt is open, and not after it closes", "focus goes back to the element that had it before the prompt opened", "the prompt is closed, and focus is back, before decline or confirm fires"; changes.html: "a prompt closed by a change gives focus back and stops making the page inert" | testdriver | covered |
| CA-39 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt) | Step 4: declined: fire `decline` (bubbles), after steps 2–3, and return; the action doesn't run. | submit.html: "declining fires decline at the button and doesn't submit"; actions.html: every "… only after the user confirms"; prompt.html: "the prompt is closed, and focus is back, before decline or confirm fires" | testdriver | covered |
| CA-40 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt) | Steps 5–6: fire `confirm` (bubbles), after steps 2–3, then run the action. | submit.html: "confirming fires confirm, then submit with the button as submitter"; events.html: "confirm fires just before the action runs, so its listeners see the page as it was"; prompt.html: "the prompt is closed, and focus is back, before decline or confirm fires" | testdriver | covered |
| CA-41 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt), [#other-features](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#other-features) | Removing the element while its prompt is open sets the prompt to null and removes it "as in step 3", "without firing any event and without running the action": when it is removed, not at the next rendering update, the page stops being inert and focus goes back to the element that had it; putting the element back doesn't bring the prompt back, and the element asks again. | prompt.html: "removing the element closes its prompt without an answer", "removing the element removes its prompt, and it asks again when it is put back", "removing the element removes its prompt at once, and putting it back in the same task doesn't bring the prompt back", "removing the element gives focus back to the element that had it before the prompt opened" | testdriver | covered |
| CA-42 | [#close-the-confirm-prompt](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#close-the-confirm-prompt) | Note: the action runs with the transient activation of the confirm button, so a `target="_blank"` link opens without being blocked, even when script asked without activation or the earlier activation expired. | activation.html: "a target=_blank link clicked from script with no user activation opens after the user confirms", "after an earlier activation expired, a target=_blank link clicked from script opens after the user confirms" (the first needs a page with no user activation yet, and reports PRECONDITION_FAILED, not a failure, on a page that has had some) | testdriver | covered |
| CA-43 | [#changes-while-open](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-while-open) | Can no longer ask: doesn't need confirmation: attribute removed or emptied, a link or area lost its `href`, an input changed to a type the attribute doesn't apply to. | changes.html: "removing the attribute closes the prompt as declined", "setting the attribute to the empty string closes the prompt as declined", "a link that loses its href closes the prompt as declined", "an area that loses its href closes the prompt as declined", "changing an input to a type the attribute doesn't apply to closes the prompt as declined" | testdriver | covered |
| CA-44 | [#changes-while-open](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-while-open) | Can no longer ask: a `button` or `input` that is disabled, by its own attribute or by a `fieldset` ancestor (as HTML defines it, so not a button in the fieldset's first `legend`). | changes.html: "disabling the button closes the prompt as declined", "disabling an input closes the prompt as declined", "disabling a fieldset around the button closes the prompt as declined", "disabling a fieldset doesn't close the prompt of a button in its first legend" | testdriver | covered |
| CA-45 | [#changes-while-open](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-while-open) | In "update the rendering", before focus fixup, each open prompt whose element can no longer ask closes with false, in tree order; a change undone before that keeps the prompt (as the open issue "When a change closes the prompt" describes). | changes.html: "prompts that can no longer ask close in tree order", "two open prompts that can no longer ask both close as declined", "changes undone before the rendering is updated keep the prompt open", "a change undone in a later microtask of the same task keeps the prompt open" | testdriver | covered |
| CA-46 | [#changes-while-open](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-while-open) | "The `decline` event fires as it does when the user declines"; the action doesn't run, and the confirming keys do nothing afterward. | changes.html: "removing the attribute closes the prompt as declined", "after the prompt closes this way, the keys that would have confirmed do nothing" | testdriver | covered |
| CA-47 | [#changes-while-open](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-while-open) | Changing the attribute to another non-empty value "doesn't close the prompt and doesn't change the message". | changes.html: "changing the attribute to another question keeps the prompt open"; [manual/prompt-manual.html](manual/prompt-manual.html) step 3 | testdriver + manual | partly: the message has no API |
| CA-48 | [#patch-button](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-button) | Step 1 (unchanged): a disabled button returns before asking, also when a `fieldset` disables it. | actions.html: "a click event dispatched at a disabled button or input doesn't ask" (a `click` event dispatched from script is what reaches the activation behavior of a disabled control); "checkboxes and disabled buttons don't ask" (a real click, which a disabled control doesn't get) and "disabled inputs, and a button in a disabled fieldset, don't ask" (`click()`, which HTML stops earlier, in the method) show that the other ways in don't ask either | testdriver | covered |
| CA-49 | [#patch-button](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-button) | Step 2 (unchanged): a button whose document isn't fully active returns. | — | — | untestable: such a document can't show a prompt or run the action either way, so nothing differs |
| CA-50 | [#patch-button](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-button) | New step 3: a submit button with a form owner runs the remaining steps and asks in submit, after validation. | submit.html: "the prompt shows only after constraint validation passes", "formnovalidate skips validation but still asks" | testdriver | covered |
| CA-51 | [#patch-button](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-button) | New step 4: any other button asks with the remaining steps (reset, command, popover), including a submit button with no form owner. | actions.html: reset, command, popover subtests; submit.html: "submit buttons with no form owner ask too"; actions.html: "a command button in a form asks before its command, and doesn't submit" | testdriver | covered |
| CA-52 | [#patch-input](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-input) | Step 1 (unchanged): an input that isn't mutable (disabled) returns before asking. | actions.html: "a click event dispatched at a disabled button or input doesn't ask"; "disabled inputs, and a button in a disabled fieldset, don't ask" (`click()`, which HTML stops in the method) | testdriver | covered |
| CA-53 | [#patch-input](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-input) | New step 2: Reset Button and Button states, and Submit and Image Button states with no form owner, ask with the remaining steps; with a form owner they ask in submit. | actions.html: "a reset button resets only after the user confirms", "a popover target button shows or hides the popover only after the user confirms"; submit.html: "submit buttons with no form owner ask too", "input type=submit and type=image ask too" | testdriver | covered |
| CA-54 | [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | Step 1: a link without `href` returns (see CA-6). | applies.html: "a and area elements without an href don't ask" | testdriver | covered |
| CA-55 | [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | Step 2: the hyperlink suffix of an `ismap` image is computed from the click and used when the link is followed after the answer. | actions.html: "a confirmed link with an ismap image keeps the coordinates of the click" | testdriver | covered |
| CA-56 | [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | Step 3: the user navigation involvement is that of the activation that asked, kept for the step that follows the link (a user's click: user-initiated; a click from script: not, even though the user confirmed). | actions.html: "a link the user clicked is followed as a user-initiated navigation after the user confirms", "a link clicked from script is followed as a navigation the user didn't start, even after the user confirms" (through the Navigation API's `userInitiated`) | testdriver | covered |
| CA-57 | [#patch-hyperlinks](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-hyperlinks) | Step 4: ask, then follow the hyperlink (or download it). | actions.html: "a link is followed only after the user confirms"; applies.html: "an area element with an href asks before it is followed"; actions.html: "a link with a download attribute asks, and declining fires decline" | testdriver | covered (the download itself: CA-9) |
| CA-58 | [#opening-elsewhere](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#opening-elsewhere) | A link opened elsewhere with a modifier key asks first, in the link's document, and opens where the user chose, once, only after the user confirms; nothing opens if the user declines. | new-tab.html: "a link opened with ${how} asks first, and opens nothing if the user declines", "a link opened with ${how} opens elsewhere after the user confirms" (Control and a click, Shift and a click) | testdriver | covered |
| CA-59 | [#opening-elsewhere](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#opening-elsewhere) | Opening a link without running its activation behavior (a middle click, a context menu command) "must instead ask for confirmation". | new-tab.html: the same two subtests for a middle click; [manual/prompt-manual.html](manual/prompt-manual.html) step 6 (context menu) | testdriver + manual | partly: the context menu has no WebDriver input |
| CA-60 | [#opening-elsewhere](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#opening-elsewhere) | "Commands that don't navigate, such as copying the link's address, bookmarking it, or dragging it, don't ask." | [manual/prompt-manual.html](manual/prompt-manual.html) step 6; native demo: "A link opened in a new tab asks here first" | manual | partly: browser commands and drags to the browser's UI have no WebDriver input |
| CA-61 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit) | Submission asks after interactive validation: an invalid form shows no prompt; `formnovalidate` skips validation but asks. | submit.html: "the prompt shows only after constraint validation passes", "formnovalidate skips validation but still asks" | testdriver | covered |
| CA-62 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit) | The new step asks only when `confirmed` is false, the submitter isn't the form, and it needs confirmation: `requestSubmit()` with no submitter doesn't ask; `requestSubmit(button)`, `click()`, and implicit submission do. | submit.html: "requestSubmit(button) asks, and requestSubmit() doesn't", "button.click() on a submit button asks, as a real click does", "implicit submission asks when the default button has the attribute" | testdriver | covered |
| CA-63 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit) | It sets firing submission events to false before asking, so the form can be submitted again, and asking again while the prompt is open returns. | submit.html: "submitting again while the prompt is open doesn't open a second prompt or submit twice", "confirming fires confirm, then submit with the button as submitter" | testdriver | covered |
| CA-64 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit) | After the user confirms, submit runs again from the submitter, with "the same userInvolvement" as the submission that asked (a user's click: user-initiated; `requestSubmit()` from script: not, even though the user confirmed) and validation again ("it passes unless script changed the form in the meantime"), then the `submit` event, with the button as `submitter`. | submit.html: "confirming fires confirm, then submit with the button as submitter", "constraint validation runs again after the user confirms", "a form the user submitted with a click is submitted as a user-initiated navigation after the user confirms", "a form submitted from script is submitted as a navigation the user didn't start, even after the user confirms" (through the Navigation API's `userInitiated`) | testdriver | covered |
| CA-65 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit), [#other-features](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#other-features) | The submit() method path is unchanged: `form.submit()` doesn't ask. | submit.html: "form.submit() doesn't ask" | testdriver | covered |
| CA-66 | [#patch-submit](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#patch-submit) | The order for a submit button: `click`, validation, the prompt, `confirm`, `submit`. | submit.html: "declining fires decline at the button and doesn't submit", "confirming fires confirm, then submit with the button as submitter", "the prompt shows only after constraint validation passes" | testdriver | covered |
| CA-67 | [#other-features](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#other-features) | Restates: the `command` event fires at the target only after the user confirms, for built-in and custom commands; popovers are shown, hidden, or toggled after. | actions.html: "a custom command fires only after the user confirms", "a built-in command runs only after the user confirms", "a popover target button shows or hides the popover only after the user confirms" | testdriver | covered |
| CA-68 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | `::confirm` is a pseudo-element selector, also after a compound selector, with `::confirm::backdrop`; it represents the element's open prompt, and author rules on it style the prompt. | styling.html: "::confirm and ::confirm::backdrop parse", "author rules for ::confirm style the prompt"; reftests/backdrop.html | automated + reftest | covered |
| CA-69 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | "It is rendered in the top layer, and has a `::backdrop`, like a modal dialog." | reftests/backdrop.html: "looks like backdrop-ref.html" | reftest | covered |
| CA-70 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | "It inherits from its originating element." | styling.html: "::confirm inherits from the element that asked" | automated | covered |
| CA-71 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | "The properties that apply to it are those that apply to a `dialog` element." | styling.html: "author rules for ::confirm style the prompt" (border-radius, padding, background), reftests/backdrop.html (opacity) | automated + reftest | partly: a sample of properties |
| CA-72 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | `::confirm-message`, `::confirm-cancel`, and `::confirm-accept` represent the message and the two buttons. Their originating element is the element that asked, so they follow it and can't follow `::confirm`; author rules on them style the parts. | styling.html: "the pseudo-elements for the message and the buttons parse", "author rules style the message and the buttons" | automated | covered |
| CA-73 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#user-agent-styles) | The user agent rules for the parts: the message spans the grid with `white-space: pre-line`; the button shown first has `justify-self: end`; both buttons get the rules for `button` elements. | styling.html: "the user agent style sheet styles the message and the buttons"; [manual/prompt-manual.html](manual/prompt-manual.html) step 1 | automated + manual | covered |
| CA-74 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#user-agent-styles) | The user agent style sheet for `::confirm`: `position: fixed`, `inset: 0`, the max sizes, `overflow: auto`, `border: solid`, `padding: 1em`, Canvas and CanvasText, `text-align: start`, and the grid with two columns and `gap: 1em 0.5em`. | styling.html: "the user agent style sheet styles ::confirm like a modal dialog" | automated | covered |
| CA-75 | [#user-agent-styles](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#user-agent-styles) | `margin: auto`, with `inset-inline: 0` (from `inset: 0`), `width: fit-content`, and `height: fit-content`, which center the box; `::confirm::backdrop { background: rgba(0, 0, 0, 0.1) }`. | [manual/prompt-manual.html](manual/prompt-manual.html) step 4; native demo: "The styled prompt and its backdrop" (both for the backdrop) | manual | partly: the backdrop's computed style has no API (getComputedStyle takes one pseudo-element), and 10% black is within the reftest comparison's tolerance; where the box sits isn't checked |
| CA-89 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | The boxes of the three parts are children of the `::confirm` box and inherit from it. | styling.html: "the message and the buttons inherit from ::confirm" | automated | covered |
| CA-90 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | The four are element-backed pseudo-elements: pseudo-classes other than structural ones can follow them, "and match by the state of the box itself"; pseudo-elements such as `::before` can follow them. | styling.html: "the pseudo-elements for the message and the buttons parse" (`:hover`), "pseudo-classes after the buttons match by the state of each button" (`:focus`) | testdriver | partly: a sample of pseudo-classes |
| CA-91 | [#the-pseudo-elements](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#the-pseudo-elements) | "The properties that apply to `::confirm-message` are those that apply to a `div` element, and the properties that apply to the two buttons are those that apply to a `button` element." | styling.html: "author rules style the message and the buttons" | automated | partly: a sample of properties |
| CA-92 | [#asking-steps](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#asking-steps) | If the cancel button can't be focused, focus goes to the prompt's box, never to the confirm button. | styling.html: "focus starts on the prompt's box, not on the confirm button, when the cancel button is hidden", "focus starts on the cancel button when the message scrolls" | testdriver | covered |
| CA-76 | [#changes-to-html](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-to-html) | Restates CA-1, CA-4, CA-12, CA-15 for the HTML Standard. | as those rows | automated | covered |
| CA-77 | [#changes-to-html](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-to-html) | `confirm` is a translatable attribute. | — | — | untestable: translation tools have no web-exposed API |
| CA-78 | [#changes-to-html](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#changes-to-html) | The index of attributes and events, and a definition of `::confirm` in CSS Pseudo-Elements. | — | — | untestable: editorial |
| CA-79 | [#a11y](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#a11y) | The prompt has the `alertdialog` role, its accessible name is the message, and it is modal. | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) steps 1, 2; native demo: "A screen reader reads the question as an alert dialog and keeps you in it" | manual | partly: the prompt has no element for `get_computed_role()` |
| CA-80 | [#a11y](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#a11y) | Focus starts on the cancel button; Esc and other close requests decline; focus goes back when the prompt closes. | the rows they restate: CA-22, CA-33, CA-34; [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 4 | testdriver + manual | covered |
| CA-81 | [#a11y](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#a11y) | "Authors should keep that name short and make it a verb"; "Authors should still make the element's own label say what it does." | — | — | untestable: authoring advice |
| CA-82 | [#security-privacy](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#security-privacy) | The prompt "must not look like browser UI", and "the user agent should not show the page's origin in it". | native demo: "The prompt looks like part of the page, not the browser" | manual | partly: how it looks has no API |
| CA-83 | [#security-privacy](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#security-privacy) | "Script can open a prompt without user activation, by calling `click()` or `requestSubmit()`." | activation.html: "a target=_blank link clicked from script with no user activation opens after the user confirms"; submit.html: "requestSubmit(button) asks, and requestSubmit() doesn't", "button.click() on a submit button asks, as a real click does" | testdriver | covered |
| CA-84 | [#security-privacy](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#security-privacy) | The prompt "doesn't block other pages or the browser"; it is in the page and can be closed. | prompt.html: "script keeps running while the prompt is open", "Esc declines" | testdriver | partly: other pages and the browser's own UI can't be reached from a test |
| CA-85 | [#security-privacy](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#security-privacy) | "A prompt is not a safeguard that servers can rely on"; links should not change state on the server. | — | — | untestable: advice for servers |
| CA-86 | [#security-privacy](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#security-privacy) | "This specification exposes no new information about the user." | — | — | untestable: a statement about the design |
| CA-87 | [#intro](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#intro) | "User agents that don't support this specification ignore the attribute." | — | — | untestable: describes other user agents |
| CA-88 | [#other-features](https://arronei.github.io/HTML-Additions/confirm-attribute/spec/#other-features) | Restates: `window.confirm()` is unchanged. | idl.html: "inline event handlers on a button still reach window.confirm()" (guard) | automated | covered (guard) |

## Subtests that pass in a browser without the feature

Before this work, 6 of the 45 subtests passed in stock Chromium, and new-tab.html couldn't run there at all (see
above).

The 6: actions.html "checkboxes and disabled buttons don't ask"; prompt.html "removing the element closes its prompt
without an answer"; submit.html "an empty attribute doesn't ask", "a canceled click doesn't ask"; and two guards,
kept: idl.html "other elements have no confirmMessage, and buttons have no confirm property", "inline event handlers
on a button still reach window.confirm()".

The four that weren't guards checked only that nothing happened, which is also what a browser without the feature
does; each now first shows the feature working (a control element asks, or the page is inert because a prompt is
open), so it fails without it.

Now 2 of 119 pass in stock Chromium, both listed in [baseline-passes.json](baseline-passes.json) with a reason.
`node tools/run-tests.mjs --baseline confirm-attribute` exits 0.

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or weakened; new cases went
into new subtests. Besides the rows below, every assertion that was already there gained a message that says what the
spec expects and where (most had none); that changes what a failure prints, not what is checked.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| actions.html: "checkboxes and disabled buttons don't ask" | Clicked a checkbox and a disabled button with the attribute and checked that only `click` fired. | First clicks an enabled button with the attribute (added to the fixture) and asserts that it asks and declines (positive control). | Vacuous on stock: no browser without the feature asks either. #the-content-attribute, #patch-button step 1. |
| prompt.html: "removing the element closes its prompt without an answer" | Clicked, removed the button, pressed Tab and Enter, and checked that no event fired. | Asserts, between the click and the removal, that a prompt is open (`assert_prompt_open()`: the page is inert). | Vacuous on stock: without a prompt no event fires either. #close-the-confirm-prompt. |
| submit.html: "an empty attribute doesn't ask" | Clicked a submit button with `confirm=""` and checked for `click` and `submit` only. | First submits the same form from a second button with a non-empty attribute (added to the fixture) and asserts that it asks and declines; the form's submissions are canceled. | Vacuous on stock. #the-content-attribute. The cancellation keeps a browser without the feature on the test page. |
| submit.html: "a canceled click doesn't ask" | Canceled the click and checked for `click` only. | First clicks the same button without canceling and asserts that it asks and declines; the form's submissions are canceled. | Vacuous on stock. #the-content-attribute, note. |
| new-tab.html: "a link opened with ${how} asks first, and opens nothing if the user declines", "a link opened with ${how} opens elsewhere after the user confirms" (Control and a click, a middle click) | Activated the link and answered with keys. | Asserts first that `HTMLAnchorElement.prototype.confirmMessage` exists, and fails there if not. The loop also gains a third case, Shift and a click, which makes two new subtests. | Wrong on stock in a way that broke the run: with no prompt, Enter followed the focused link in the test's own tab, `opened.html` closed it, and `--baseline` stopped.<br><br>A feature check is the only precondition that can run before the activation, which opens a tab on stock. |
| new-tab.html: "a link opened with ${how} opens elsewhere after the user confirms" (all three) | Compared the list of opened pages as soon as the first page reported. | Waits another 100 ms first, so the list is compared after a second page would have reported. | Stronger, not weaker: the action runs once (#close-the-confirm-prompt step 6, #opening-elsewhere), and a link that opened twice passed if its second page reported late. Asked for in review. |
| resources/opened.html | Reported on the BroadcastChannel `confirm-new-tab`. | Reports on the channel named in its URL's fragment, or on `confirm-new-tab` when there is none, as new-tab.html uses it. | activation.html now has a channel of its own (`confirm-activation`), so a page that new-tab.html opened late isn't counted there. new-tab.html is unaffected. |
| resources/helpers.js | — | Adds `SPACE`, `pageIsInert()`, `assert_prompt_open()`, and `eventsAt()` for the new subtests; the existing helpers are unchanged. | — |

## Polyfill results

`polyfill/expected-failures.json` didn't exist; it was created with `--update-expectations`, and updated the same way
after review. Before this work the polyfill passed all 45 subtests. Now 96 of 119 pass. The 23 expected failures, each
in the polyfill README's [differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec), labeled as
there:

- **Limit of script** (difference 1, no `::confirm`): styling.html, all 11 subtests ("::confirm and ::confirm::backdrop
  parse", "the pseudo-elements for the message and the buttons parse", "the user agent style sheet styles ::confirm
  like a modal dialog", "::confirm inherits from the element that asked", "author rules for ::confirm style the
  prompt", "the user agent style sheet styles the message and the buttons", "the message and the buttons inherit from
  ::confirm",  "author rules style the message and the buttons", "pseudo-classes after the buttons match by the state of each
  button", "focus starts on the prompt's box, not on the confirm button, when the cancel button is hidden",
  "focus starts on the cancel button when the message scrolls"), and reftests/backdrop.html "looks like backdrop-ref.html".
- **Limit of script** (difference 9, untrusted events): events.html "confirm and decline are trusted events".
- **Limit of script** (difference 10, user involvement): actions.html "a link the user clicked is followed as a
  user-initiated navigation after the user confirms"; submit.html "a form the user submitted with a click is submitted
  as a user-initiated navigation after the user confirms".

  The polyfill follows the link with a copy of the click, and submits the form with `requestSubmit()`; neither is a
  trusted event, so the browser counts the navigation as not started by the user.
- **Limit of script** (difference 15, removal is seen a frame late): prompt.html "removing the element removes its
  prompt at once, and putting it back in the same task doesn't bring the prompt back".

  Script has no hook that runs when an element is removed; the polyfill looks once per frame, so the prompt stays
  until then, and stays for good if the element is back by then.

  (A mutation observer would see the removal sooner, at the end of the task's script, but still not when it happens.)
- **Polyfill gap** (difference 7, content attributes): idl.html "onconfirm is an event handler content attribute on
  HTML elements", "ondecline is an event handler content attribute on HTML elements"; events.html "onconfirm and
  ondecline content attributes run when the user answers".
- **Polyfill gap** (difference 11, SVG and MathML): idl.html "onconfirm and ondecline are on SVG and MathML elements
  too, through GlobalEventHandlers".
- **Polyfill gap** (difference 12, order): changes.html "prompts that can no longer ask close in tree order". Each
  prompt checks its own element once per frame, so prompts close in the order they opened.
- **Polyfill bug** (difference 13, `ismap`): actions.html "a confirmed link with an ismap image keeps the coordinates
  of the click". The polyfill dispatches its copy of the click at the link, not at the image the user clicked, so the
  browser adds no `?x,y`.
- **Polyfill bug** (difference 14, disabled controls): actions.html "a click event dispatched at a disabled button or
  input doesn't ask". The polyfill's `click` listener doesn't check whether the control is disabled, so a `click`
  event that script dispatches at a disabled reset or plain button opens a prompt, which closes as declined at the
  next frame; `decline` fires where nothing should.

The polyfill's code wasn't changed.

## Mutation check

Ten plausible wrong implementations, each a one-line change to a copy of the polyfill, were swapped in and the whole
suite run with `--polyfill` (the original was restored and checked with `cmp` after each). A mutant is caught when a
result differs from the expected failures. All ten were caught; the mutation observer needed a new subtest.

| Mutant | Caught by |
| --- | --- |
| `needsConfirmation` trims the value, so a value of only spaces doesn't ask | applies.html: "a value that is only white space asks" * |
| Submit buttons ask in their activation behavior, before constraint validation | submit.html: "the prompt shows only after constraint validation passes" |
| Focus starts on the confirm button | 55 subtests, such as prompt.html: "focus starts on the cancel button, so Enter declines", "Space declines, because focus starts on the cancel button" * |
| The action runs before `confirm` fires | 16 subtests, such as events.html: "confirm fires just before the action runs, so its listeners see the page as it was" * |
| Removing the element fires `decline` | prompt.html: "removing the element closes its prompt without an answer" |
| "Disabled" is `el.disabled` or a `fieldset[disabled]` ancestor, ignoring the first `legend` | changes.html: "disabling a fieldset doesn't close the prompt of a button in its first legend" * |
| No check for an open prompt, so a second activation opens a second prompt | submit.html: "submitting again while the prompt is open doesn't open a second prompt or submit twice" * |
| A mutation observer closes the prompt as soon as the element can no longer ask, instead of at the rendering update | changes.html: "a change undone in a later microtask of the same task keeps the prompt open" * (added after this mutant passed the first run; changes.html was then run with it) |
| Focus goes to the element when the prompt closes, not to the element that had it | prompt.html: "focus goes back to the element that had it before the prompt opened" *; changes.html: "a prompt closed by a change gives focus back and stops making the page inert" * |
| `decline` doesn't bubble | actions.html: "declining fires decline, which bubbles, and never cancel"; events.html: "decline bubbles and can't be canceled" *, "confirm and decline bubble to the document and the window" *, "declining the prompt of a button in a modal dialog doesn't cancel or close the dialog" * |

\* a subtest added in this work.

An independent review then ran 23 more. Twenty were already caught.

Three passed every subtest (marked † below), so the earlier claim that every plausible mutant was caught didn't hold;
the subtests named for them were added, or, for the third, an existing one made to wait.

Two more were run for the other subtests added after review. All 25 are now caught, except the one noted under the
table, which changes nothing a page can see in this browser:

| Mutant | Caught by |
| --- | --- |
| † Activating the confirm button doesn't check whether the element can still ask | changes.html: "activating the confirm button of an element that can no longer ask declines" * |
| † The answer's event fires, and the action runs, before the prompt is removed and focus goes back | prompt.html: "the prompt is closed, and focus is back, before decline or confirm fires" * |
| † A confirmed link opened elsewhere opens twice, the second copy 120 ms after the first | new-tab.html: "a link opened with ${how} opens elsewhere after the user confirms" (3), which now wait before they compare the list (see the approval table); before, 1 of the 3 caught it |
| A removed element's prompt is dropped without closing it as in step 3, so focus doesn't go back | prompt.html: "removing the element gives focus back to the element that had it before the prompt opened" * |
| A link with a `download` attribute doesn't ask | actions.html: "a link with a download attribute asks, and declining fires decline" * |

The review's own double-open mutant called `window.open()` twice in the confirmed action.

Chromium's popup blocker allows one window per user activation and blocks the second call, so that mutant opens one
page and nothing differs for a test to catch; the row above is the same mistake made in a way the browser lets through
(the second copy loads in a frame, which `resources/opened.html` reports like any other).

The subtests added after review for removal and for a submission's user involvement fail on the polyfill itself
(differences 15 and 10, limits of script), so no mutant of the polyfill can show that they catch a wrong
implementation; what is checked is that they fail in a browser without the feature, at their preconditions.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **What `document.activeElement` is while the prompt is open.** #asking-steps runs the focusing steps for the cancel
   button, which isn't in the DOM.

   The spec doesn't say what `activeElement` returns then (the element? `body`? the root, as the Chromium patch
   does?).

   The tests only check that it isn't the element or the previously focused element, and use inertness, which the spec
   does define, to see that a prompt is open.
2. **Several prompts at once.** Each element has its own prompt, and nothing stops script from opening a second one
   (with `click()`) while the first is open. Which is on top, which one Esc closes, and whether the second makes the
   first inert aren't said. The tests rely only on both being open and on the tree order of #changes-while-open.
3. **Whether the page hears the prompt's events.** The spec doesn't say whether key and click events on the prompt's
   buttons are dispatched to the page (for example to capturing listeners on the window).

   If they are, a page can change the element in the same task as the user's answer.

   The tests don't listen for them; the subtest for the "with false if element can no longer ask" branch of activating
   the confirm button gets there another way (ambiguity 10).
4. **"A localized string for 'OK'"** when the accessible name is empty: the accessible name computation can return
   white space only (for example `aria-label=" "`). Is that "empty"?
5. **The message's line breaks.** "Line breaks in it are kept" and `white-space: pre-line` agree for LF, but the
   attribute value can hold CR or CRLF from script; `pre-line` treats them as segment breaks too, so this is probably
   fine, but the spec could say "segment breaks".
6. **Removal "as in step 3".** The removal steps say to remove the prompt "as in step 3 above", which also moves focus
   back to the element that was focused before.

   The tests check that for another element that is still in the document, and check it, with inertness, right after
   `remove()` returns, reading "when an element is removed" as part of the removal and not of the next rendering
   update; the spec could say so.

   If the element that had focus was the one removed, or is also gone, the focus fixup rule applies; the tests don't
   depend on that case.
7. **Inheritance of `::confirm::backdrop`.** `::confirm` inherits from its element, but the spec doesn't say what
   `::confirm::backdrop` inherits from (CSS Position 4 says a `::backdrop` inherits from its originating element, which
   here is a pseudo-element). The tests don't check the backdrop's inherited values.
8. **User involvement after a confirmed click from script.** #patch-hyperlinks keeps the user involvement of the
   original activation, so a link clicked from script and then confirmed by the user is a navigation the user "didn't
   start", although the user did confirm it. The tests follow the text; the spec could say whether that is intended.
9. **The `formnovalidate` path and "validation again".** After the user confirms, submit runs validation again, which
   can now fail and fire `invalid` after `confirm`, so a page sees `confirm` and then no submission. The spec says this
   happens only if script changed the form, which is what the test does; it could also say that `confirm` has then
   already fired.
10. **Where in "update the rendering" the check for changes runs.** #changes-while-open puts it "before it runs the
    focus fixup step", which leaves open whether it comes before or after the animation frame callbacks, and before or
    after resize observers. changes.html "activating the confirm button of an element that can no longer ask declines"
    assumes it comes after the animation frame callbacks, as the focus fixup step does: a callback puts the attribute
    back in each frame and a timer removes it again, so the prompt stays open while the element can't ask between
    frames.

    If the check ran before those callbacks, the prompt would close at the first frame and the subtest would fail at
    "the prompt is still open".

    That is also the only way a page can reach the "with false if element can no longer ask" branch without hearing
    the prompt's own events (ambiguity 3); the spec could name the step the check follows.
11. **The user agent rules didn't center the prompt.** Settled: #user-agent-styles now has the insets and the
    `fit-content` sizes of HTML's rules for a modal `dialog`, which center the box.
