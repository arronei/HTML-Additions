# Toggle buttons: requirements and tests

Every testable requirement in the [Toggle Buttons spec](https://arronei.github.io/HTML-Additions/toggle-button/spec/),
section by section, with the subtests that check it.

It covers explicit "must" statements and the requirements that the spec states as plain declaratives: definitions,
algorithm steps, the IDL, rendering, the accessibility mapping, and the notes that follow from them.

Rows marked "Derived from HTML" follow from the definition of a toggle button and the HTML Standard. The introduction,
"Changes to HTML", "For later", and "Alternate proposals" are not normative and have no rows, except the last row,
TB-69.

The open issues have none either: the tests check what the normative text says today, and a row that an open issue
could change says so. TB-66 to TB-70 were added after the others, and stand where their section is.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse and keyboard input, or accessibility queries)
- **reftest**
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 70 requirements.

- **63 covered**
- **0 proxy**
- **5 partly** (color, forced colors, and the exposed pressed state need a person)
- **0 gaps**
- **2 untestable** (advice to authors)

Before this work there were 34 subtests, 1 of which, a listed guard, passed in a browser without the feature. Now there
are 110: 104 in five testharness.js files and 6 reftests. The same guard is still the only one that passes without the feature.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TB-1 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | `toggle` is a boolean attribute of `button`: present means on, whatever its value. | idl.html: "isToggle reflects toggle" | automated | covered |
| TB-2 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | Only `button` elements: `toggle` on an `<input type=button>` or another element does nothing. | toggle.html: "only a button element with toggle toggles, from when it gets the attribute" | automated | covered |
| TB-3 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | A button with `toggle` is a toggle button if its type is in neither the Submit Button nor the Reset Button state: type `button`, a missing type, and an unknown one all count. It follows changes to either attribute. | toggle.html: "toggle works on every type but submit and reset", "only a button element with toggle toggles, from when it gets the attribute" | automated | covered |
| TB-4 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | A toggle button isn't a submit button, "even when it has no `type` attribute": activating it doesn't submit the form. | forms.html: "a toggle button with no type does not submit its form", "the user can't submit a form with a toggle button with no type" | automated, testdriver | covered |
| TB-5 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | Derived from HTML: so it isn't the default button (implicit submission, `:default`), and `requestSubmit()` and `FormData` throw for it as a submitter. | forms.html: "a toggle button with no type is not the default button", "a toggle button with no type is not a submit button anywhere" | automated, testdriver | covered |
| TB-6 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | Derived from HTML: the `type` IDL attribute returns "button" for a toggle button without a valid type, because the getter returns "submit" only for a submit button. | forms.html: "the type IDL attribute of a toggle button with no type is "button"" | automated | covered |
| TB-7 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | Authoring: "should write `type="button"`" in a form. | — | — | untestable: advice to authors |
| TB-8 | [#the-toggle-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-toggle-attribute) | "On a button that submits or resets a form, `toggle` does nothing": it submits or resets as before, doesn't toggle, isn't submitted for being pressed, is in no group, and looks the same. | forms.html: "on a submit or reset button, toggle does nothing"; groups.html: "buttons that are not toggle buttons are not in the group"; accessibility.html: "pressed does not change the look of a button that is not a toggle button"; native demo | automated | covered |
| TB-9 | [#the-pressed-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-pressed-attribute) | `pressed` is an enumerated attribute: the empty string is Pressed, `mixed` (ASCII case-insensitive) is Mixed, missing is Not Pressed, and any other value, also `false`, is Pressed. | idl.html: "the pressed getter returns the state", "any pressed value but the mixed keyword is the Pressed state"; toggle.html: "activation goes by the state of pressed, whatever its value is"; accessibility.html: "the look follows the state" | automated | covered (open issue; tested as written) |
| TB-10 | [#the-pressed-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-pressed-attribute) | The attribute holds the current state: the user agent changes it on activation, and the page can change it at any time, also on a disabled button. | toggle.html: "a click changes the state, then fires input and change, which bubble", "the user can't toggle a disabled button with the mouse or the keyboard"; accessibility.html: "a page can restyle the states with a plain selector" | automated, testdriver | covered |
| TB-11 | [#the-pressed-attribute](https://arronei.github.io/HTML-Additions/toggle-button/spec/#the-pressed-attribute) | `pressed` "has no effect on a `button` that is not a toggle button": not submitted, not changed by a click, in no group, and no change of look. | forms.html: "a pressed toggle button with a name is in the form data"; toggle.html: "only a button element with toggle toggles, from when it gets the attribute"; groups.html: "buttons that are not toggle buttons are not in the group"; accessibility.html: "pressed does not change the look of a button that is not a toggle button" | automated | covered |
| TB-12 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Step 1: remember the reset state of the button and of every other button in its group, whatever its state, at every activation, in a form or not. | forms.html: "a reset brings back the state from before the first activation", "a reset restores a group", "an activation remembers the whole group, and only the group", "an activation remembers the buttons of the group that are not pressed too", "a later activation remembers a button that has joined the group since", "an activation outside a form counts when the form that the button moves to is reset" | automated | covered |
| TB-13 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Step 2: a pressed button's attribute is removed. | toggle.html: "a click changes the state, then fires input and change, which bubble", "activation goes by the state of pressed, whatever its value is" | automated, testdriver | covered |
| TB-14 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Step 3: otherwise `pressed` is set to the empty string, so a mixed button becomes pressed. | toggle.html: "activating a mixed button presses it", "activation goes by the state of pressed, whatever its value is" | automated | covered |
| TB-15 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Steps 5 and 6: `input`, then `change`, fire at the button, after the state has changed, and `change` also fires if an `input` listener changes the button or removes it. Both bubble, only `input` is composed, neither is cancelable, and both are plain `Event`s. | toggle.html: "a click changes the state, then fires input and change, which bubble", "input and change are plain events, and only input is composed", "in a shadow tree, a button toggles, and only input reaches the host", "change fires whatever an input listener does" | automated, testdriver | covered |
| TB-16 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | "Fire an event": the user agent fires both, so they are trusted. | toggle.html: "input and change are trusted" | automated | covered |
| TB-17 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Step 4: "If `button` is not connected, return": such a button toggles, and fires no events. | toggle.html: "a button that isn't connected toggles, and fires no events", "a button that a click listener removes toggles, and fires no events" | automated | covered |
| TB-18 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Toggling is part of the button's activation behavior, so every activation does it (a click, one on a descendant or label, `click()`, a `MouseEvent` from script), `stopPropagation()` doesn't stop it, and a `click` that isn't a `MouseEvent` doesn't do it. | toggle.html: "every way to activate a button toggles it", "stopping the click's propagation does not stop the toggle", "a click event that is not a MouseEvent does not toggle" | automated, testdriver | covered |
| TB-19 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | The step comes after the one that returns for a disabled button: the `disabled` attribute, or a disabled fieldset outside its first legend. | toggle.html: "a disabled button does not toggle, and an enabled one beside it does", "the user can't toggle a disabled button with the mouse or the keyboard", "a click event from script does not toggle a disabled button" | automated, testdriver | covered |
| TB-66 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | And after the one that returns if the node document is not fully active: a button in a document with no window, or in that of a removed frame, doesn't toggle. | toggle.html: "a button in a document that has no window does not toggle", "a button in the document of a removed frame does not toggle" | automated | covered |
| TB-20 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | For a toggle button the form owner steps are skipped, "and continue with the steps for `commandfor` and `popovertarget`", also without a type, where HTML returns. | toggle.html: "the command of a toggle button without a type fires in a form", "the popover of a toggle button without a type opens in a form" | automated | covered |
| TB-21 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | A toggle button controls a built-in target if it has `popovertarget`, or `commandfor` and a `command` that is neither Custom nor Unknown.<br><br>The attributes alone decide, whether or not the target exists. Such a button doesn't toggle and fires no events; what it controls works, and `pressed` is the page's. | toggle.html: "a button that controls a built-in target leaves pressed alone", "the attributes alone decide whether a button controls a built-in target", "a button that controls a built-in target keeps the state the page gave it" | automated | covered (see ambiguity 6) |
| TB-22 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | A button with a custom command, an unknown one, or no `commandfor` toggles. | toggle.html: "a custom command fires after the state has changed", "the attributes alone decide whether a button controls a built-in target" | automated | covered |
| TB-23 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Note: the change happens after `click`. A `click` listener sees the old state, `preventDefault()` anywhere on the path keeps it, and what a listener changes counts. | toggle.html: "the state changes after click, and canceling the click keeps it", "canceling the click anywhere on its path keeps the state", "what a click listener changes counts, because toggling comes after the click" | automated | covered |
| TB-24 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Note: no `input` or `change` when the page sets the attribute. | toggle.html: "no events fire when the page sets the state"; groups.html: "leaving a group keeps the state" | automated | covered |
| TB-25 | [#toggling](https://arronei.github.io/HTML-Additions/toggle-button/spec/#toggling) | Note: Enter and Space activate it. | toggle.html: "Space and Enter toggle"; forms.html: "the user can't submit a form with a toggle button with no type" | testdriver | covered |
| TB-26 | [#example-command](https://arronei.github.io/HTML-Additions/toggle-button/spec/#example-command) | A custom command fires after the button has changed, so its listener reads the new state from `event.source`. | toggle.html: "a custom command fires after the state has changed", "the events come in order: click, input, change, command" | automated | covered |
| TB-27 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | `togglegroup` is any text, compared as it is: case, spaces, and every character count. | groups.html: "a group is one form owner and one exact, non-empty name", "the name is any text, compared as it is" | automated | covered |
| TB-28 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | A group is one tree: a shadow tree has groups of its own, and a tree that isn't in the document has them too. | groups.html: "a shadow tree has groups of its own", "a group works in a tree that isn't in the document" | automated | covered |
| TB-29 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | A group has one form owner, or none, also through the `form` attribute. | groups.html: "a group is one form owner and one exact, non-empty name" | automated | covered |
| TB-30 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | A missing or empty `togglegroup` is no group, and only toggle buttons are in one. Disabled buttons and those with a built-in target are. | groups.html: "a group is one form owner and one exact, non-empty name", "buttons that are not toggle buttons are not in the group", "disabled buttons, and buttons with a built-in target, are in the group too", "pressing a button releases one with a built-in target" | automated | covered |
| TB-31 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | When the user agent sets `pressed`, "whatever its old value", and the button is then Pressed, it must remove `pressed` from every other button in the group, mixed ones and those with a built-in target too: in an activation, before `input` fires, and in a reset, also one of a button that is Pressed already. | groups.html: "pressing a button releases the others in its group, which fire no events", "mixed buttons in a group", "the others are released by the time input fires", "pressing a button releases one with a built-in target"; forms.html: "a reset that presses a button releases the others in its group", "a reset to pressed releases mixed buttons, also when the button is pressed already" | automated | covered |
| TB-32 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | The same when the page sets it: with the IDL attribute, `setAttribute()`, `toggleAttribute()`, or an attribute node, to any value that means Pressed, from Mixed, and again when it is Pressed already; at once. | groups.html: "setting the pressed IDL attribute releases the others", "setting the content attribute releases the others at once", "the button whose attribute was set last stays pressed", "however the attribute is set to a value that means pressed, the others are released", "setting pressed on the button that is pressed releases mixed ones" | automated | covered |
| TB-33 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | A pressed button that joins a group where another is pressed must be released: by insertion (also inside another element, or as a clone), or a change of `togglegroup`, `toggle`, `type`, or `form`; at once. | groups.html: "a pressed button that joins a group gives way to the one already pressed", "a pressed button that joins by a change of any attribute gives way", "a pressed button that joins by being moved or inserted gives way", "a pressed button that joins a group gives way at once" | automated | covered |
| TB-34 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | The same when its form owner changes: it moves to another form (also with `moveBefore()`), or the form is removed or changes its ID with no change to the button. | groups.html: "a pressed button that joins because its form owner changes, with no change to the button, gives way", "a pressed button that joins by moveBefore() gives way", "a pressed button that joins by being moved or inserted gives way" | automated | covered |
| TB-35 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | "In markup with two pressed buttons in a group, the first one stays pressed", in the page and in `innerHTML`. | groups.html: "the rule for markup applies while the page is parsed", "with two pressed buttons in the markup, the first stays pressed" | automated | covered |
| TB-67 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | If several buttons join at the same time, each gives way in tree order, "disregarding those it hasn't come to yet": the first stays pressed, unless a button that was in the group before is. | groups.html: "of several buttons that join when their forms are removed, the first in tree order stays pressed", "of several buttons that join when they are inserted, the first in tree order stays pressed" | automated | covered |
| TB-36 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | A mixed button that joins, and a pressed one that joins a group with only mixed ones, keep their states; so does one that leaves, or moves within its group. | groups.html: "joining releases only a pressed button, and only for a pressed one", "leaving a group keeps the state" | automated | covered |
| TB-37 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | Note: several buttons can be mixed; pressing one releases the rest. | groups.html: "mixed buttons in a group" | automated | covered |
| TB-38 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | Note: the events fire at the button the user activated, not at the one that is released. | groups.html: "pressing a button releases the others in its group, which fire no events" | automated | covered |
| TB-39 | [#groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#groups) | Note: every button is its own tab stop, and the arrow keys do nothing. | groups.html: "every button in a group is a tab stop", "Tab reaches every button in a group, and the arrow keys do nothing" | automated, testdriver | covered (open issue; tested as written) |
| TB-40 | [#example-groups](https://arronei.github.io/HTML-Additions/toggle-button/spec/#example-groups) | Activating the pressed button of a group releases it, so the group can be empty. | groups.html: "pressing a button releases the others in its group, which fire no events", "Tab reaches every button in a group, and the arrow keys do nothing" | automated, testdriver | covered |
| TB-41 | [#example-group-one-stays](https://arronei.github.io/HTML-Additions/toggle-button/spec/#example-group-one-stays) | A page can cancel the click that would release the last one. | groups.html: "a page can keep one button of a group pressed" | automated | covered (open issue; tested as written) |
| TB-42 | [#forms](https://arronei.github.io/HTML-Additions/toggle-button/spec/#forms) | A pressed toggle button with a name is submitted: `name=value`, or `name=on` without a `value` attribute (an empty one is an empty value). | forms.html: "a pressed toggle button with a name is in the form data", "which pressed buttons are submitted" | automated | covered |
| TB-43 | [#forms](https://arronei.github.io/HTML-Additions/toggle-button/spec/#forms) | In tree order with the other controls. | forms.html: "toggle buttons are submitted in tree order with the other controls" | automated | covered |
| TB-44 | [#forms](https://arronei.github.io/HTML-Additions/toggle-button/spec/#forms) | Step 1: one that is disabled, has a `datalist` ancestor, has no name or an empty one, or is mixed or not pressed is skipped. | forms.html: "a pressed toggle button with a name is in the form data", "which pressed buttons are submitted" | automated | covered |
| TB-45 | [#example-forms](https://arronei.github.io/HTML-Additions/toggle-button/spec/#example-forms) | The example's form submits `q=lamp&stock=on&view=list`, in a real submission. | forms.html: "a real submission has the pressed buttons, as in the spec's example" | automated | covered |
| TB-46 | [#forms](https://arronei.github.io/HTML-Additions/toggle-button/spec/#forms) | A toggle button is barred from constraint validation: `willValidate`, `checkValidity()`, `:invalid`, the `invalid` event, and submission. | forms.html: "a toggle button is barred from constraint validation", "a custom error on a toggle button does not block its form" | automated | covered |
| TB-47 | [#reset](https://arronei.github.io/HTML-Additions/toggle-button/spec/#reset) | A toggle button is resettable: every one whose form owner is the form is reset, also a disabled one, after the `reset` event unless that is canceled. | forms.html: "which buttons a reset button resets", "a reset takes effect after the reset event, before reset() returns" | automated, testdriver | covered |
| TB-48 | [#reset](https://arronei.github.io/HTML-Additions/toggle-button/spec/#reset) | The reset state starts as null and is remembered only by an activation that toggles: a reset leaves a button without one alone, and a canceled click or a state the page sets doesn't count. | forms.html: "what counts as the state from before the first activation", "an activation remembers the whole group, and only the group" | automated | covered |
| TB-49 | [#reset](https://arronei.github.io/HTML-Additions/toggle-button/spec/#reset) | Remembering keeps the first state; a reset sets `pressed` to match it and sets it back to null. | forms.html: "a reset brings back the state from before the first activation", "after a reset, a state the page sets is the new starting state", "what counts as the state from before the first activation", "a reset restores a group" | automated | covered |
| TB-50 | [#reset](https://arronei.github.io/HTML-Additions/toggle-button/spec/#reset) | A reset that sets a button to Pressed releases the others in its group (#groups: "by the user agent"). | forms.html: "a reset that presses a button releases the others in its group", "a reset to pressed releases mixed buttons, also when the button is pressed already" | automated | covered |
| TB-68 | [#reset](https://arronei.github.io/HTML-Additions/toggle-button/spec/#reset) | A reset must run the reset algorithm of the toggle buttons whose reset state is Pressed before that of the others, so a mixed button of a group is mixed again wherever it is in the tree. | forms.html: "a reset restores a mixed button of a group, wherever it is in the tree", "an activation remembers the whole group, and only the group" | automated | covered |
| TB-51 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | The partial interface: read-write `isToggle` (boolean), `pressed` and `toggleGroupName` (DOMString), on `HTMLButtonElement` only. | idl.html: "the IDL attributes are on HTMLButtonElement", "each IDL attribute is an accessor, on HTMLButtonElement only" | automated | covered |
| TB-52 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | `isToggle` must reflect `toggle`. | idl.html: "isToggle reflects toggle", "isToggle and toggleGroupName convert what they are set to" | automated | covered |
| TB-53 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | `toggleGroupName` must reflect `togglegroup`. | idl.html: "toggleGroupName reflects togglegroup", "isToggle and toggleGroupName convert what they are set to" | automated | covered |
| TB-54 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | `[CEReactions]`: the setters run custom element reactions before they return. | idl.html: "the setters run custom element reactions before they return" | automated | covered (optional: needs customized built-in elements) |
| TB-55 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | Note: there is no `toggle` or `toggleGroup` IDL attribute, so a page's own functions keep working in `onclick`. | idl.html: "the IDL attributes are on HTMLButtonElement" | automated | covered |
| TB-56 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | The `pressed` getter returns "true", "mixed", or "false", on any button. | idl.html: "the pressed getter returns the state", "pressed gets and sets the attribute on any button" | automated | covered |
| TB-57 | [#idl](https://arronei.github.io/HTML-Additions/toggle-button/spec/#idl) | The `pressed` setter: "false" removes the attribute, "mixed" sets "mixed", and anything else, after conversion to a string, sets the empty string. | idl.html: "the pressed setter takes strings and booleans", "the pressed setter matches "false" and "mixed" exactly" | automated | covered (see ambiguity 11) |
| TB-58 | [#rendering](https://arronei.github.io/HTML-Additions/toggle-button/spec/#rendering) | The states are attributes, so plain selectors match them, and an author's border and background win over the default look. | accessibility.html: "a page can restyle the states with a plain selector" | automated | covered |
| TB-59 | [#rendering](https://arronei.github.io/HTML-Additions/toggle-button/spec/#rendering) | A user agent must make the three states look different from each other, as drawn, on a disabled button too, and as the state changes. | reftests/pressed.html, reftests/mixed.html, reftests/mixed-pressed.html, and the same three with disabled- before the name (each must not look like its reference); accessibility.html: "the three states look different", "the look follows the state" | reftest, automated | covered (the first accessibility.html subtest is stricter than the spec: see [the approval table](#changes-to-existing-subtests-needs-owner-approval)) |
| TB-60 | [#rendering](https://arronei.github.io/HTML-Additions/toggle-button/spec/#rendering) | "… without relying on color alone." | manual/appearance-manual.html steps 1 and 2; native demo | manual | partly: the reftests show that there is a difference, and a person judges whether it is more than a color |
| TB-61 | [#rendering](https://arronei.github.io/HTML-Additions/toggle-button/spec/#rendering) | "… including in forced colors mode." | manual/appearance-manual.html step 3; native demo | manual | partly: no WebDriver command turns forced colors on |
| TB-62 | [#accessibility](https://arronei.github.io/HTML-Additions/toggle-button/spec/#accessibility) | A toggle button has the `button` role, and its content is its name, in every state. | accessibility.html: "the role and the name are a button's", "the role and the name are the same in every state" (the first is a guard) | testdriver | covered |
| TB-63 | [#accessibility](https://arronei.github.io/HTML-Additions/toggle-button/spec/#accessibility) | Its state is exposed as `aria-pressed` false, true, or mixed, and follows changes. | manual/assistive-technology-manual.html steps 1, 2, 4, and 5; native demo | manual | partly: no stable WebDriver command reads the pressed state |
| TB-64 | [#accessibility](https://arronei.github.io/HTML-Additions/toggle-button/spec/#accessibility) | The user agent ignores an author's `aria-pressed`. | manual/assistive-technology-manual.html step 3; native demo. accessibility.html: "the role and the name are the same in every state" shows that it changes neither the role nor what an activation does. | manual, testdriver | partly, as the row above |
| TB-70 | [#accessibility](https://arronei.github.io/HTML-Additions/toggle-button/spec/#accessibility) | A toggle button that controls a built-in target with a command that has a pressed state of its own (`mute`, `play-pause`, `fullscreen` in More Built-in Commands) exposes that state, whatever its `pressed` attribute says. | manual/assistive-technology-manual.html step 6 | manual | partly: no stable WebDriver command reads the pressed state, and it needs More Built-in Commands as well |
| TB-65 | [#accessibility](https://arronei.github.io/HTML-Additions/toggle-button/spec/#accessibility) | Authoring: no `aria-pressed` on a toggle button, and the same name in every state. | — | — | untestable: requirements for authors, for a conformance checker |
| TB-69 | [#html-changes](https://arronei.github.io/HTML-Additions/toggle-button/spec/#html-changes) | Derived from HTML, and from a note in the non-normative "Changes to HTML": a toggle button without a type in a form is the invoker of the popover it controls, so pressing the mouse on it doesn't dismiss the popover before the click hides it. | toggle.html: "the user can close a popover with the toggle button that opened it, without a type in a form" | testdriver | covered |

## Subtests that pass in a browser without the feature

One, listed in [baseline-passes.json](baseline-passes.json): accessibility.html "the role and the name are a
button's", because a toggle button keeps the role and name of an ordinary one.

`node tools/run-tests.mjs --baseline toggle-button` exits 0.

The state is read through the `pressed` IDL attribute, which is undefined without the feature, so an assertion that a
state does not change fails there too.

## Changes to existing subtests (needs owner approval)

No existing subtest was renamed, and no expected value was changed, loosened, or removed. New cases are in new subtests.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| All 34 | Many assertions had no message, or one that named no section. | Each says what the spec expects and names its section. The assertions are the same. | A failure should read as a to-do. |
| accessibility.html "the three states look different" | A function of its own collected the computed styles. | It calls `look()` in resources/toggle.js, which collects the same properties with their names. | Two new subtests need it too. |
| accessibility.html "the three states look different" (**open question to the owner**) | It asks for three different computed styles. | Unchanged. | It is stricter than the spec.<br><br>The "must" in #rendering is that the states *look* different, and the default style sheet is "a sketch", so a browser that draws the states natively, with the same computed style, conforms and fails this subtest.<br><br>The six reftests check the look itself. Should the subtest stay, go, or should the spec's style sheet become normative? |
| groups.html (file) | No testdriver.js, and an empty body. | It loads testdriver.js, and four buttons (`#parsed`) are in the page's markup. | For two new subtests: the Tab key, and the rule for markup while the page is parsed. No other subtest uses those buttons or their group. |

## Expected failures with the polyfill

88 of 110 subtests pass with the polyfill. The 22 in [expected-failures.json](../polyfill/expected-failures.json) were sorted
with a script that can do more: the [reference model](#mutation-check) passes 109, all but the first one here. So only that one is
impossible in script.

**Limit of script** (1)

- toggle.html "input and change are trusted": an event that script dispatches is never trusted.

**Polyfill gap** (18): script could do it, and the polyfill doesn't.

- toggle.html "stopping the click's propagation does not stop the toggle" (listed before). The polyfill toggles in a bubbling listener on `window`.
  Wrapping `click()` and `dispatchEvent()`, and a task after the user's clicks, would do it.
- toggle.html "canceling the click anywhere on its path keeps the state": a listener that the page adds to `window` runs after the
  polyfill's, which could move itself to the end.
- toggle.html "a button that isn't connected toggles, and fires no events" and "a button in the document of a removed frame does not toggle" (which toggles it
  in the frame first): the clicks never reach the page's `window`. Wrapping `click()` would do it.
- toggle.html "the command of a toggle button without a type fires in a form", "the popover of a toggle button without
  a type opens in a form", and "the user can close a popover with the toggle button that opened it, without a type in
  a form"; forms.html "a toggle button with no type is not the default button" and "a toggle button is barred from
  constraint validation" (both listed before), "a toggle button with no type is not a submit button anywhere", "the
  type IDL attribute of a toggle button with no type is "button"", and "a custom error on a toggle button does not
  block its form": the browser takes the button for a submit button.

  The polyfill could give it `type="button"`, though the page would see that attribute.
- forms.html "toggle buttons are submitted in tree order with the other controls" (listed before): the `formdata` listener appends at the end. It could rebuild the list in order.
- groups.html "setting the content attribute releases the others at once" (listed before) and "a pressed button that joins a group gives way at once": a
  `MutationObserver` runs a microtask late. The methods that change attributes and the tree could be wrapped.
- groups.html "a group works in a tree that isn't in the document": only the document is observed. Other trees could be, once a wrapped method sees them.
- groups.html "a pressed button that joins because its form owner changes, with no change to the button, gives way" and "of several buttons that join when their
  forms are removed, the first in tree order stays pressed": the polyfill doesn't watch a form's `id` or its removal.

**Polyfill bug** (3): the polyfill does something the spec rules out.

- toggle.html "a click event that is not a MouseEvent does not toggle": the listener takes any event named `click`.
- toggle.html "a button that a click listener removes toggles, and fires no events": it doesn't check that the button is connected before it fires them.
- forms.html "a reset restores a mixed button of a group, wherever it is in the tree": it resets the buttons in tree order, and not those whose reset state is Pressed first.

All five failures listed before this work are polyfill gaps. The polyfill's README had them under its differences without a
label.

## Mutation check

The polyfill fails 22 subtests, so wrong implementations were made from a reference model instead: a separate script, outside this
repository, that wraps the DOM methods and does everything the spec asks but trusted events. Each row is one tempting mistake, run
against every test. Each one fails at least one subtest that the model passes:

| Wrong implementation | Subtests that fail | For example |
| --- | --- | --- |
| State flips before the click event and flips back if canceled, as a checkbox does | 8 | forms.html "what counts as the state from before the first activation" |
| Pressing releases only pressed buttons, not mixed ones, as details does | 10 | forms.html "an activation remembers the whole group, and only the group" |
| Activating a mixed button releases it (pressed treated as boolean) | 6 | accessibility.html "the look follows the state" |
| A pressed button that joins a group releases the one there, as a radio button does | 16 | forms.html "an activation remembers the whole group, and only the group" |
| A toggle button without a type is still a submit button | 10 | forms.html "a toggle button with no type does not submit its form" |
| A reset restores only the button the user activated | 5 | forms.html "a reset restores a group" |
| A reset releases every button (goes to Not Pressed) | 11 | forms.html "a reset brings back the state from before the first activation" |
| A mixed button is submitted | 1 | forms.html "a pressed toggle button with a name is in the form data" |
| Without a value attribute the entry is empty (the button value) | 6 | forms.html "a pressed toggle button with a name is in the form data" |
| The pressed button of a group cannot be released, as a radio button | 5 | forms.html "a reset that presses a button releases the others in its group" |
| The form owner is ignored in groups | 9 | forms.html "a reset restores a mixed button of a group, wherever it is in the tree" |
| A button with a built-in command toggles too | 4 | toggle.html "a button that controls a built-in target leaves pressed alone" |
| A built-in command counts only if its target exists | 1 | toggle.html "the attributes alone decide whether a button controls a built-in target" |
| Any commandfor, also custom, stops the toggle | 5 | toggle.html "a custom command fires after the state has changed" |
| UA rule matches any button[pressed] | 1 | accessibility.html "pressed does not change the look of a button that is not a toggle button" |
| UA rule changes the computed style but nothing is painted | 6 | reftests/disabled-mixed-pressed.html "doesn't look like disabled-mixed-pressed-ref.html" |
| Group names compared case-insensitively | 2 | groups.html "a group is one form owner and one exact, non-empty name" |
| A button that is not connected fires the events | 2 | toggle.html "a button that isn't connected toggles, and fires no events" |
| Groups only among connected buttons | 1 | groups.html "a group works in a tree that isn't in the document" |
| Released buttons fire input and change | 1 | groups.html "pressing a button releases the others in its group, which fire no events" |
| A change of form owner without a change to the button is not noticed | 2 | groups.html "a pressed button that joins because its form owner changes, with no change to the button, gives way" |
| pressed reflects as a string: "" for pressed | 87 | accessibility.html "the role and the name are the same in every state" |
| The others are released after the events | 1 | groups.html "the others are released by the time input fires" |
| The mixed keyword is case-sensitive | 4 | accessibility.html "the look follows the state" |
| A disabled fieldset is ignored | 1 | toggle.html "a click event from script does not toggle a disabled button" |
| The reset state is never cleared | 2 | forms.html "after a reset, a state the page sets is the new starting state" |
| The reset state is remembered at the click, also a canceled one | 1 | forms.html "what counts as the state from before the first activation" |
| The reset state is the state in the markup, as defaultChecked | 3 | forms.html "a reset brings back the state from before the first activation" |
| Setting pressed again on a pressed button does nothing, as details open | 4 | forms.html "a reset to pressed releases mixed buttons, also when the button is pressed already" |
| Submit buttons with toggle and pressed are in groups | 2 | groups.html "buttons that are not toggle buttons are not in the group" |
| input is not composed | 2 | toggle.html "input and change are plain events, and only input is composed" |
| change fires before input | 13 | groups.html "pressing a button releases the others in its group, which fire no events" |
| Buttons that join when a subtree is moved in are not noticed (only the root of the insertion) | 2 | groups.html "a pressed button that joins by being moved or inserted gives way" |
| The pressed setter compares case-insensitively | 1 | idl.html "the pressed setter matches "false" and "mixed" exactly" |
| Toggle entries come last in the form data | 1 | forms.html "toggle buttons are submitted in tree order with the other controls" |
| Only the first activation of a button remembers its group | 1 | forms.html "a later activation remembers a button that has joined the group since" |
| Buttons of the group that are not pressed are not remembered | 1 | forms.html "an activation remembers the buttons of the group that are not pressed too" |
| No change event if an input listener changed the state back | 1 | toggle.html "change fires whatever an input listener does" |
| No change event if an input listener removed toggle | 1 | toggle.html "change fires whatever an input listener does" |
| Pressing releases only the first other button, as the details rule does | 8 | forms.html "an activation remembers the whole group, and only the group" |
| A pressed button that joins gives way to a mixed one too | 7 | forms.html "an activation remembers the whole group, and only the group" |
| Groups compare the form attribute, not the form owner | 9 | forms.html "a reset restores a mixed button of a group, wherever it is in the tree" |
| A reset skips disabled buttons | 1 | forms.html "which buttons a reset button resets" |
| A reset goes through the buttons in reverse tree order, not Pressed first | 2 | forms.html "an activation remembers the whole group, and only the group" |
| An activation sets pressed="true" | 3 | toggle.html "a click changes the state, then fires input and change, which bubble" |
| An empty popovertarget does not count as a built-in target | 1 | toggle.html "the attributes alone decide whether a button controls a built-in target" |
| An activation outside a form is not remembered | 1 | forms.html "an activation outside a form counts when the form that the button moves to is reset" |
| A state the page sets later updates the reset state | 3 | forms.html "what counts as the state from before the first activation" |
| A button in a datalist is submitted | 1 | forms.html "which pressed buttons are submitted" |
| A state the page sets counts as the first change | 4 | forms.html "a reset brings back the state from before the first activation" |
| A reset does nothing to a button that is in its reset state already | 1 | forms.html "a reset to pressed releases mixed buttons, also when the button is pressed already" |
| Removing toggle removes pressed | 1 | forms.html "the user can't submit a form with a toggle button with no type" |
| Pressing does not release a button with a built-in target | 1 | groups.html "pressing a button releases one with a built-in target" |
| Buttons without a type are in no group | 2 | groups.html "the rule for markup applies while the page is parsed" |
| The default look wins over the author's | 1 | accessibility.html "a page can restyle the states with a plain selector" |
| The reset state belongs to the form owner at the activation, so a button that moved is not reset | 1 | forms.html "an activation outside a form counts when the form that the button moves to is reset" |
| A reset goes through the buttons in tree order, not Pressed first | 1 | forms.html "a reset restores a mixed button of a group, wherever it is in the tree" |
| A reset does the Pressed buttons last | 2 | forms.html "an activation remembers the whole group, and only the group" |
| Of several buttons that join at once, the last stays pressed | 5 | groups.html "with two pressed buttons in the markup, the first stays pressed" |
| Of several buttons that join at once, each gives way to the others, so none stays pressed | 5 | groups.html "with two pressed buttons in the markup, the first stays pressed" |
| Several buttons that join at once do not look at each other, so all stay pressed | 5 | groups.html "with two pressed buttons in the markup, the first stays pressed" |
| A button that is not connected does not toggle | 2 | toggle.html "a button that isn't connected toggles, and fires no events" |
| Not connected is checked before each event | 1 | toggle.html "change fires whatever an input listener does" |
| A button in a document that is not fully active toggles | 2 | toggle.html "a button in a document that has no window does not toggle" |
| A button without a type does not count as the invoker of its popover, so a click on it dismisses the popover and shows it again | 1 | toggle.html "the user can close a popover with the toggle button that opened it, without a type in a form" |

65 wrong implementations, all caught. The last 30 came from an independent review and from the changes to the spec
that followed it; six of the review's weren't caught at first, and led to new subtests.

Two of the others led to changes in the tests: ignoring a disabled fieldset wasn't caught at first (it takes a click
event from script to see it), and a button without a type that still submits navigated the test page away and stopped
the run (it is now a plain failure).

One more variant is right, and shows that the tests allow it: the model with the states drawn in another way, so that the computed style of the button is the
same in all three. It fails only the model's one subtest and accessibility.html "the three states look different", which is in
[the approval table](#changes-to-existing-subtests-needs-owner-approval).

## Ambiguities

Where the spec contradicts itself, is silent, or leaves something to the implementer. "Tested as written" means that a
subtest follows the literal text and changes if the text does.

**Owner** marks a question about what the feature should do, which only the spec owner can settle. The others have an
answer that follows from the rest of the spec or from HTML, and need only wording.

Numbers 1 to 5, 7, 17, and most of 13 are settled: the spec now gives the order of a reset, says what happens when
several buttons join at the same time and when `pressed` is set on a pressed button, puts the new step after the one
for a document that isn't fully active, fires no events at a button that isn't connected, lists the changes to the
steps for the target popover and to the note on submission, and says that a button whose command has a pressed state
of its own exposes that one (7, decided by the editor on 2026-12-23).

A reset handles the pressed ones in tree order (17), so of two in one group the last stays pressed. The others keep
their numbers.

6. **Buttons that do nothing** (**Owner**). The attributes alone decide that a button controls a built-in target.

   So a button whose `popovertarget` or `commandfor` matches nothing, whose command its target doesn't support
   (`close` on a `div`), or that has both a custom command and `popovertarget`, neither toggles nor controls anything
   built in. Tested as written, except for the unsupported command.

   Recommended: keep it, because the page would otherwise change with the order in which it is built, and say so in a
   note.
8. **The default look** (**Owner**; also an open issue). The "must" asks for a difference without color, also in
   forced colors. The sketch does that barely for pressed: in forced colors the background is lost, and what is left
   is an inset border 2 pixels wide, whose sides differ only in lightness.

   In a dark color scheme white text on the tint has a contrast of about 3.2:1 in Chromium, under the 4.5:1 that WCAG
   asks for.

   Also, HTML gives buttons `appearance: auto`, and an engine that draws them natively may ignore the border and
   background of its own style sheet (Chromium does), so these rules alone can draw nothing.

   Recommended: say that the states must be visible with the native appearance too, and add a mark that survives
   forced colors, such as `outline: 2px solid; outline-offset: -4px`. On a disabled button in Chromium, the sketch's
   mixed state differs from not pressed only in a pale dashed border.

   The reftests ask only for a visible difference, whatever makes it. The existing subtest "the three states look
   different" asks for more: a difference in the computed style (see [the approval
   table](#changes-to-existing-subtests-needs-owner-approval)).
9. **`role` on a toggle button.** The mapping gives it the `button` role. With `role="switch"`, `menuitemcheckbox`, or `tab`, which [ARIA in HTML](https://w3c.github.io/html-aria/#el-button) allows on a
   `button`, `aria-pressed` doesn't apply. Recommended: "The state is exposed only while the element's computed role is `button`; with another role, the
   author's ARIA attributes give the state." Not tested.
10. **The life of the reset state.** Nothing says what happens to it when a button is cloned, or stops being a toggle button and becomes one
    again. An `input` hands its dirty flags to its clone. Recommended: add cloning steps that copy the reset state, and "When a
    button stops being a toggle button, set its reset state to null." Not tested.
11. **`pressed = "MIXED"`** sets the Pressed state in script, and `pressed="MIXED"` is the Mixed state in markup. Tested as written. Recommended: match ASCII case-insensitively in the setter,
    or say in a note that it is exact.
12. **`form` in a fragment.** HTML ignores a `form` attribute outside the document. So with `innerHTML`, buttons of one `togglegroup` for different forms are one group until
    they are inserted, and all but the first pressed one are released for good. This follows from the text. Recommended: a note. The tests press such buttons after inserting them.
13. **A button that is the first child of a `select`.** HTML makes it inert and, when it has no `type`, keeps it out of the submit buttons. Nothing here keeps it
    out of the toggle buttons, so with `toggle`, `pressed`, and a `name` it would be submitted, and it would be in a group. Recommended: exclude it from the toggle
    buttons in #the-toggle-attribute. Not tested.
14. **An empty `togglegroup`.** "Its value is any text", but an empty one names no group. Recommended for authors: "If present, it must not be empty", as for the `name` of `details`.
15. **Restoring state** (**Owner**; an open issue). Whether a reload or going back brings the state back. Not tested.
16. **Toggle and switch.** The two proposals don't contradict each other. They differ on purpose in one way that could
    surprise: a `click` listener sees the old state on a toggle button, and the new one on a switch and a checkbox.

    The Abstract here says that the `switch` attribute for checkboxes "already covers" switches, while #alt-switch
    says what it leaves out. Recommended for the Abstract: "because the `switch` attribute proposed for HTML
    checkboxes, and The Switch Element, are about those".
