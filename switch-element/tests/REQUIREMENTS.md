# The Switch Element: requirements and tests

Every testable requirement in [The Switch Element](https://arronei.github.io/HTML-Additions/switch-element/spec/),
section by section, with the subtests that check it.

It covers explicit "must" statements and the requirements that the spec states as plain declaratives: definitions,
algorithm steps, the IDL, rendering, the accessibility mapping, and the notes that follow from them.

The introduction and the alternatives are not normative and have no rows.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse, touch, and keyboard input, or accessibility queries)
- **reftest**
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 120 requirements.

- **109 covered**
- **8 partly** (what is left needs a person)
- **0 gaps**
- **3 untestable**

Before this work there were 48 subtests. Now there are 208: 199 in nine testharness.js files, and 9 reftests. None passes in a browser without the
feature, so [baseline-passes.json](baseline-passes.json) is empty.

The sizes and colors in the spec's default style sheet are "rules like these", so the new subtests don't ask for them. They set their own sizes, or compare.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SW-1 | [#the-switch-element](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-switch-element) | A listed element: in `form.elements`, `form.length`, and `fieldset.elements`, by ID and name, in tree order. | idl.html: "a switch is in form.elements"; forms.html: "a switch is a listed element" | automated | covered |
| SW-2 | [#the-switch-element](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-switch-element) | A form-associated element: its form owner is the form that `form` names, or else the nearest ancestor form, or the one the parser gives it. | forms.html: "the form owner", "the parser sets the form owner"; idl.html: "form and labels" | automated | covered |
| SW-3 | [#the-switch-element](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-switch-element) | Interactive content: in a label, a click on it is for it and not for the first control of the label. | activation.html: "a click on interactive content in a label is not for the switch" | automated, testdriver | covered |
| SW-4 | [#the-switch-element](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-switch-element) | The parts can be in any order. | rendering.html: "the first child of each kind is used, also when the children change", "the thumb is in front of the sides also when it comes first in the switch" | automated | covered |
| SW-5 | [#the-switch-element](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-switch-element) | The content model, and the authoring rules in #when-to-use, #labels, and #forms ("should give each switch … its own name"). | — | — | untestable: advice to authors |
| SW-6 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | A switch is on or off, and starts off. There is no third state. | state.html: "the state follows the attribute at once", "a switch is never indeterminate", "moving or removing a switch keeps its state"; idl.html: "the members of the interfaces" | automated | covered |
| SW-7 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | `checked` is a boolean attribute that gives the starting state, whatever its value. | state.html: "the checked attribute gives the starting state", "the state follows the attribute at once" | automated | covered |
| SW-8 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | While the dirty checkedness flag is false, adding the attribute turns the switch on and removing it turns it off. | state.html: "the state follows the attribute until it is changed", "the state follows the attribute at once" | automated | covered |
| SW-9 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | A change by the user or through `checked` sets the flag, also when the state stays the same, and then the attribute has no effect. | state.html: "a change by the user or through checked makes the state dirty", "the state follows the attribute until it is changed" | automated, testdriver | covered |
| SW-10 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | Cloning copies the checkedness and the flag, also for a switch inside what is cloned. | state.html: "a clone has the same state", "a clone copies the state and the dirty flag", "cloning an ancestor copies the state too" | automated | covered |
| SW-11 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | "A user agent that restores what the user typed after a reload should restore the checkedness too." | state.html: "a browser that restores a checkbox restores a switch" | automated | covered (a "should": tested by going back, and only where a checkbox is restored) |
| SW-12 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | `:checked` matches a switch that is on, by its state and not the attribute. | state.html: "pseudo-classes", "setting checked changes the state and fires no events", ":checked goes by the state and :default by the attribute"; switch-position.html: "the page can set switch-position, which changes only the look" | automated | covered |
| SW-13 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | `:default` matches a switch with a `checked` attribute. | state.html: "pseudo-classes", ":checked goes by the state and :default by the attribute" | automated | covered |
| SW-14 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | `:disabled` and `:enabled` match a switch that is and isn't disabled. | state.html: "pseudo-classes", "which switches are disabled", "script can change a disabled switch" | automated | covered |
| SW-15 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | `:indeterminate` never matches. | state.html: "a switch is never indeterminate", "pseudo-classes" | automated | covered |
| SW-16 | [#state](https://arronei.github.io/HTML-Additions/switch-element/spec/#state) | A switch is disabled by its `disabled` attribute, or by a disabled fieldset, except in the first legend. | state.html: "which switches are disabled", "a disabled fieldset disables a switch"; activation.html: "the user can not change a switch in a disabled fieldset" | automated, testdriver | covered |
| SW-17 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | A switch is focusable unless it is disabled: with `focus()`, and with Tab. | accessibility.html: "a switch can have the focus", "a switch needs no attributes to be exposed and focusable"; activation.html: "Tab reaches a switch, and skips a disabled one", "a disabled switch does nothing" | automated, testdriver | covered |
| SW-18 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Legacy-pre-activation: the state is the opposite, and the flag true, before the `click` event fires. | activation.html: "a click listener sees the new state", "a click changes the state, then fires click, input, and change"; state.html: "a change by the user or through checked makes the state dirty" | testdriver | covered |
| SW-19 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Legacy-canceled-activation: canceling the click, anywhere on its path, puts back the checkedness **and** the flag from before the click. (Note: on a checkbox, HTML puts back only the checkedness.) | activation.html: "canceling the click puts the state back", "canceling the click puts the dirty flag back too", "canceling the click goes back to the state from before it, whatever a listener set", "the click can be canceled anywhere on its path" | automated, testdriver | covered |
| SW-20 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Derived from DOM: these run for any click `MouseEvent`, also from script and on a descendant, and not for another event named `click`; a listener that stops the propagation doesn't stop them. | activation.html: "which events from script activate a switch", "a click on the content changes the state", "stopping the click's propagation does not stop the events", "a switch in a shadow tree" | automated | covered |
| SW-21 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Step 1: a switch that isn't connected changes, and fires no `input` or `change`; the check is made once. | activation.html: "a click on a switch that is not connected changes the state and fires no input or change", "a switch that a listener removes" | automated | covered |
| SW-22 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Steps 2 and 3: `input` (bubbles, composed), then `change` (bubbles). | activation.html: "a click changes the state, then fires click, input, and change", "what kind of events input and change are", "a switch in a shadow tree", "a click listener can change the state, and input and change still fire" | automated, testdriver | covered |
| SW-23 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | "Fire an event": the user agent fires both, so they are trusted, and so is the click of a key press. | activation.html: "the events of a click and of Space are trusted" | testdriver | covered |
| SW-24 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | No events fire when script changes the state. | state.html: "setting checked changes the state and fires no events"; dragging.html: "a drag ends when script turns the switch on" | automated | covered |
| SW-25 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Space activates the switch when the key is released. | activation.html: "Space works when the key is released", "Space changes the state" | testdriver | covered |
| SW-26 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Enter does what it does on a checkbox: implicit submission, and no change of state. HTML presses the default button, and "in a form with no submit button, that does nothing". | activation.html: "Enter submits the form and leaves the state alone", "Enter presses the default button of the form", "Enter does what it does on a checkbox when the default button is disabled", "Enter does nothing in a form with no submit button, or with no form" | testdriver | covered (open issue; tested as written) |
| SW-27 | [#activation](https://arronei.github.io/HTML-Additions/switch-element/spec/#activation) | Derived from HTML: the user can't click a disabled switch, or change it by its label. | activation.html: "a disabled switch does nothing", "the user can not change a switch in a disabled fieldset" | automated, testdriver | covered (see [ambiguity 2](#ambiguities) for click events from script) |
| SW-28 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A drag starts when the primary pointer is pressed anywhere on the switch, and then moves along the inline axis. | dragging.html: "a drag can start anywhere on the switch, also inside a label", "a press that starts elsewhere is not a drag", "movement across the inline axis is not a drag" | testdriver | covered |
| SW-29 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | "… with its main button if it has buttons": the middle and the right mouse button don't drag. | dragging.html: "the middle button doesn't drag the thumb", "the right button doesn't drag the thumb" | testdriver | covered |
| SW-30 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | Only the primary pointer drags: a second finger doesn't. | — | manual | partly: the runner has one finger; [manual/dragging-manual.html](manual/dragging-manual.html) step 3 |
| SW-31 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | "… farther than a small distance the user agent chooses." | — | — | untestable: the distance is the user agent's; every drag here moves 40px or more |
| SW-32 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | The thumb position starts from where it was when the pointer was pressed: 0, 1, what the page's style gives, or where a moving thumb was. | drag-position.html: "a drag of a switch that is on starts from 1", "a drag starts from the thumb position that the page's own style gives", "a drag can start while the thumb is still moving", "a drag starts from where the thumb was when the pointer was pressed" | testdriver | covered |
| SW-33 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | It changes by the distance moved along the inline axis since the press, divided by the distance the thumb can travel. | drag-position.html: "the thumb position changes by the distance moved, divided by the distance the thumb travels", "the thumb position stays between 0 and 1", "a switch with no thumb element can be dragged too" | testdriver | covered |
| SW-34 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | The distance the thumb can travel is that between where it is drawn at 0 and at 1, whatever the page's style, so the thumb stays under the pointer. | drag-position.html: "the distance the thumb travels doesn't include padding and border", "the thumb stays under the pointer when the page's style changes how far it travels", "the thumb stays under the pointer when the page moves it with translate", "the thumb stays under the pointer in a switch that is drawn larger, with scale", "the thumb stays under the pointer in a switch that is drawn larger, with zoom" | testdriver | covered |
| SW-35 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | It stays between 0 and 1. | drag-position.html: "the thumb position stays between 0 and 1"; dragging.html: "the thumb follows the pointer, and the state changes when it is let go" | testdriver | covered |
| SW-36 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | The inline axis and its direction follow the writing mode and the direction (#edge-direction). | drag-position.html: the ten named "the thumb follows the pointer in" a writing mode and a direction; dragging.html: "dragging toward on turns it on, left to right", "dragging toward on turns it on, right to left", "dragging toward on turns it on, vertical" | testdriver | covered |
| SW-37 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | During a drag the state doesn't change, and no `input` or `change` fires. | dragging.html: "the state and the events wait for the release", "the thumb follows the pointer, and the state changes when it is let go" | testdriver | covered |
| SW-38 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | At the release, at least 0.5 is on and less than 0.5 is off. | drag-position.html: "off, and released at 0.5: on", "off, and released at 0.49: off", "on, and released at 0.5: on", "on, and released at 0.49: off" | testdriver | covered |
| SW-39 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A drag that changes the state fires one click, the same event as for a press, wherever it is released, and with it one `input` and one `change`. | dragging.html: "a drag released inside the switch fires one click, the same as a press does", "a drag released outside the switch fires one click, the same as a press does", "a drag goes on when the pointer leaves the switch", "a press right after a drag works as usual", "the state and the events wait for the release" | testdriver | covered |
| SW-40 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A drag that doesn't change the state fires no click, anywhere. | dragging.html: "a drag back to the start, released inside the switch, fires no click anywhere", "a drag back to the start, released outside the switch, fires no click anywhere", "letting go on the side it came from changes nothing and fires no click" | testdriver | covered |
| SW-41 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | After the release the thumb moves on from where it was released to where the state puts it. | drag-position.html: "after a drag that turns the switch on, the thumb moves on from where it was released", "after a drag that changes nothing, the thumb moves on from where it was released" | testdriver | covered |
| SW-42 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | If the pointer is canceled, the state stays as it is. | dragging.html: "when the pointer is canceled, the state stays as it is" | testdriver, manual | partly: a finger that scrolls cancels the pointer before or soon after the drag starts; a cancel in the middle of a drag needs a person: [manual/dragging-manual.html](manual/dragging-manual.html) step 2 |
| SW-43 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A drag lasts until the release, also when the pointer leaves the switch. | dragging.html: "a drag goes on when the pointer leaves the switch", "a drag released outside the switch fires one click, the same as a press does" | testdriver | covered |
| SW-44 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | If the switch becomes disabled during a drag, by its attribute or a fieldset, the drag ends. | dragging.html: "a drag ends when the switch is disabled", "a drag ends when a fieldset around the switch is disabled" | testdriver | covered |
| SW-45 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | The same if the switch is removed from the document, also when it is put back at once. | dragging.html: "a drag ends when the switch is removed", "a drag ends when the switch is removed and put back at once" | testdriver | covered |
| SW-46 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | The same if the checkedness changes in any way, by script, a form reset, or the keyboard, also when it is changed back at once. | dragging.html: "a drag ends when script turns the switch on", "a drag ends when script turns the switch on and off again at once", "a drag ends when script adds the checked attribute, which turns the switch on", "a drag ends when script clicks the switch", "a drag ends when a form reset turns the switch on", "a drag ends when the user presses Space" | testdriver | covered |
| SW-47 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | What doesn't change the checkedness doesn't end the drag: setting `checked` to the value it has, a reset, or a change of the attribute. | dragging.html: "a drag goes on when script sets checked to the state the switch has", "a drag goes on when a form reset leaves the state as it is", "a drag goes on when script adds the checked attribute, and the state is dirty" | testdriver | covered |
| SW-48 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A drag that ends early ends "as if the pointer had been canceled": the thumb moves to where the state puts it and doesn't follow the pointer any more, and the release fires no `click` at all and changes nothing. | dragging.html: "a drag ends when the switch is disabled", "a drag ends when the switch is removed", "a drag ends when script turns the switch on", "a drag ends when script turns the switch on and off again at once", "a drag ends when a form reset turns the switch on", and the others named "a drag ends when" | testdriver | covered |
| SW-49 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | Pressing the pointer on a switch that isn't disabled doesn't start a drag-and-drop operation, also inside a `draggable` element. | dragging.html: "dragging the thumb of a switch in a draggable element doesn't start a drag and drop", "dragging the thumb of a switch that is draggable itself doesn't start a drag and drop", "dragging the thumb of a switch with a picture in its thumb doesn't start a drag and drop", "dragging the thumb of a switch in selected text doesn't start a drag and drop" | testdriver | covered |
| SW-50 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | Canceling the click refuses the change, and the thumb goes back. | dragging.html: "canceling the click cancels a drag", "canceling the click after a drag puts the thumb and the state back" | testdriver | covered |
| SW-51 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | A disabled switch can't be dragged. | dragging.html: "a disabled switch can not be dragged", "the thumb of a disabled switch doesn't follow the pointer" | testdriver | covered |
| SW-120 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | If the thumb is drawn in the same place at 0 and at 1, a drag doesn't start. | drag-position.html: "a switch whose thumb doesn't travel can be clicked but not dragged" | testdriver | covered |
| SW-52 | [#dragging](https://arronei.github.io/HTML-Additions/switch-element/spec/#dragging) | "Dragging is never the only way": a click and Space do the same. | activation.html: "a click changes the state, then fires click, input, and change", "Space changes the state" | testdriver | covered |
| SW-53 | [#labels](https://arronei.github.io/HTML-Additions/switch-element/spec/#labels) | A switch is labelable: `label.control`, `labels`, and a click on the label activates it, once. | activation.html: "a click on a label changes the state once", "a click on a switch inside its label changes the state once", "a click on interactive content in a label is not for the switch"; idl.html: "form and labels", "labels is a live NodeList" | automated, testdriver | covered |
| SW-54 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | Step 1: a switch that is disabled, in a datalist, without a name, or off is skipped. | forms.html: "which switches are submitted, and with what value", "a switch that is on is submitted, and one that is off is not", "the state is submitted, not the attribute" | automated | covered |
| SW-55 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | Steps 2 and 3: the entry is the name with the `value` attribute, or "on" without one. | forms.html: "which switches are submitted, and with what value", "a switch that is on is submitted, and one that is off is not" | automated | covered |
| SW-56 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | In tree order with the other controls, also in a real submission. | forms.html: "switches are submitted in tree order with the other controls", "a real submission has the switches in tree order" | automated | covered |
| SW-57 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | A reset sets the flag to false and the state to that of the attribute. | forms.html: "a reset goes back to the checked attribute", "after a reset, the state follows the attribute again", "which switches a reset resets, and when" | automated | covered |
| SW-58 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | A switch takes part in constraint validation: a custom error, `invalid` events, `:invalid`, and a blocked submission; a disabled one doesn't. | forms.html: "constraint validation"; idl.html: "custom validity", "the validation members" | automated | covered |
| SW-59 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | It has no constraints of its own, and there is no `required`. | forms.html: "constraint validation"; idl.html: "the members of the interfaces" | automated | covered |
| SW-60 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | Switches with the same name are not a group. | forms.html: "switches with the same name are not a group", "a switch that is on is submitted, and one that is off is not" | automated | covered |
| SW-61 | [#forms](https://arronei.github.io/HTML-Additions/switch-element/spec/#forms) | Derived from HTML: a switch isn't a field that blocks implicit submission. | activation.html: "a switch doesn't block implicit submission from a text field" | testdriver | covered |
| SW-62 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `HTMLSwitchElement`: its members, which are read-only, and that `createElement()` and the parser make one. | idl.html: "the elements have their interfaces", "the members of the interfaces", "the interface objects, whose constructors throw when called directly", "the parser keeps the parts inside the switch" | automated | covered |
| SW-63 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `[HTMLConstructor]`: a direct `new` throws, and a class that is defined for `switch` can be constructed. | idl.html: "the interface objects, whose constructors throw when called directly", "the setters run custom element reactions, and a defined class can be constructed" | automated | covered (the second is optional: it needs customized built-in elements) |
| SW-64 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `checked` gets the state, and sets it and the flag. | state.html: "setting checked changes the state and fires no events", "a change by the user or through checked makes the state dirty"; idl.html: "the attributes convert what they are set to" | automated | covered |
| SW-65 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `defaultChecked`, `disabled`, and `name` must reflect. | idl.html: "defaultChecked, disabled, and name reflect", "the attributes convert what they are set to" | automated | covered |
| SW-66 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `value` gets the attribute, or "on" if there is none, and sets the attribute. | idl.html: "value is "on" when there is no value attribute", "the attributes convert what they are set to" | automated | covered |
| SW-67 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `type` is "switch". | idl.html: "the elements have their interfaces", "the attributes convert what they are set to" | automated | covered |
| SW-68 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `form`, `labels`, and the validation members are the same as on other form controls. | idl.html: "form and labels", "labels is a live NodeList", "the validation members", "custom validity"; forms.html: "the form owner", "constraint validation" | automated | covered |
| SW-69 | [#idl](https://arronei.github.io/HTML-Additions/switch-element/spec/#idl) | `[CEReactions]` on `defaultChecked`, `disabled`, `name`, and `value`. | idl.html: "the setters run custom element reactions, and a defined class can be constructed" | automated | covered (optional: it needs customized built-in elements) |
| SW-70 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | `on` and `off` use `HTMLSwitchSideElement`, `thumb` uses `HTMLSwitchThumbElement`; neither has members, and their constructors throw. | idl.html: "the elements have their interfaces", "the parser keeps the parts inside the switch", "the interface objects, whose constructors throw when called directly", "the members of the interfaces" | automated | covered |
| SW-71 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | Of several children of a kind the first is used, also when the children change. | rendering.html: "only the first of each part is shown", "the first child of each kind is used, also when the children change"; reftests/unrendered-content.html | automated, reftest | covered |
| SW-72 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | In a `thumb`, too, only the first `on` and the first `off` are used. | rendering.html: "only the first on and the first off in a thumb are used" | automated | covered |
| SW-73 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | Other children, and text directly inside a switch, are not rendered. | rendering.html: "text directly inside a switch is not rendered", "only the first of each part is shown"; reftests/unrendered-content.html | automated, reftest | covered |
| SW-74 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | Without a `thumb` element the user agent draws one, `::slider-thumb`; with one, `::slider-thumb` doesn't exist. | rendering.html: "::slider-thumb parses", "::slider-thumb exists only when there is no thumb element", "a page can restyle every part"; reftests/parts-as-boxes.html | automated, reftest | covered |
| SW-75 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | Note: an empty `<thumb>` looks the same as none. | reftests/empty-thumb.html | reftest | covered |
| SW-76 | [#parts](https://arronei.github.io/HTML-Additions/switch-element/spec/#parts) | The thumb shows its own content, or the `on` or `off` in it for the state. | rendering.html: "the thumb shows the content for the current state", "the content of the thumb" | automated | covered |
| SW-77 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | The switch is inline, and clips what is inside. | rendering.html: "a switch is inline", "a sliding track, as in the example" | automated | covered |
| SW-78 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | The track is the background of the switch. | reftests/parts-as-boxes.html; switch-position.html: "the track and the thumb follow switch-position" | automated, reftest | covered |
| SW-79 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | Each side is as large as the whole switch, along the line and across it, and both are in the same place. | rendering.html: "both sides are as long as the whole switch, in the same place", "both sides are as high as the whole switch in horizontal-tb", "both sides are as high as the whole switch in vertical-rl", "a sliding track, as in the example" | automated | covered |
| SW-80 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | The thumb is in front of both sides, whatever the order of the children. | rendering.html: "the thumb is in front of the sides", "the thumb is in front of the sides also when it comes first in the switch" | automated | covered |
| SW-81 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/switch-element/spec/#default-style-sheet) | `isolation: isolate`: the thumb is in front of the sides, and not of what the page puts over the switch. | rendering.html: "the thumb stays behind what the page puts over the switch" | automated | covered |
| SW-82 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | The thumb is at the start of the line when off and at the end when on. | rendering.html: "on is at the right in left-to-right text", "on is at the end of the line in other directions", "on is at the end of the line in every writing mode and direction" | automated | covered |
| SW-83 | [#anatomy](https://arronei.github.io/HTML-Additions/switch-element/spec/#anatomy) | The content of a side is in the space beside the thumb: before it on the on side, and after it on the off side. | rendering.html: "the content is beside the thumb, not under it", "the content is beside the thumb in every writing mode and direction", "the shorter content is centered beside the thumb" | automated | covered |
| SW-84 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | `switch-position`: one `<number>`, initially 0. | switch-position.html: "switch-position takes a number", "the computed value is clamped" | automated | covered |
| SW-85 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | The computed value is clamped to [0,1], and the specified one isn't. | switch-position.html: "the computed value is clamped", "the specified value is not clamped" | automated | covered |
| SW-86 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | It applies to all elements, and is inherited, so the parts have it. | switch-position.html: "switch-position applies to every element and is inherited", "the default style sheet sets switch-position from the state"; drag-position.html: "every part of the switch follows a drag" | automated, testdriver | covered |
| SW-87 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | It is animated by computed value. | switch-position.html: "switch-position is interpolated by computed value"; rendering.html: "switch-position can be animated" | automated | covered |
| SW-88 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | The default style sheet sets it from the state, with a transition, and the page's rules win. | switch-position.html: "the default style sheet sets switch-position from the state", "the page can set switch-position, which changes only the look", "revert goes back to the thumb position of the state", "the default transition runs unless the user prefers reduced motion" | automated | covered |
| SW-89 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | During a drag the user agent overrides it, above every declaration, also `!important` ones and the `style` attribute. | drag-position.html: "a drag overrides an important declaration", "a drag overrides an important declaration in the style attribute" | testdriver | covered |
| SW-90 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | … "and without the transition." | drag-position.html: "during a drag there is no transition" | testdriver | covered |
| SW-91 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | `switch-position()` takes no arguments, and is the element's own computed value, as a number. | switch-position.html: "switch-position() takes no arguments", "switch-position() is a number in other properties"; rendering.html: "switch-position can be set, and switch-position() reads it" | automated | covered |
| SW-92 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | `switch-position()` is valid wherever a `<number>` is valid in the value of a property. | switch-position.html: "switch-position() is valid wherever a number is", "switch-position() is a number in other properties" | automated | covered |
| SW-93 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | In `switch-position` itself it makes the declaration invalid at computed-value time. | switch-position.html: "switch-position() in switch-position itself is invalid at computed-value time" | automated | covered |
| SW-94 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | Note: setting it doesn't turn a switch on. | switch-position.html: "the page can set switch-position, which changes only the look" | automated | covered |
| SW-95 | [#the-thumb-position](https://arronei.github.io/HTML-Additions/switch-element/spec/#the-thumb-position) | The thumb, the color of the track, and the two sides follow it. | switch-position.html: "the track and the thumb follow switch-position", "the transition of switch-position moves every part in step"; drag-position.html: "every part of the switch follows a drag"; reftests/parts-as-boxes.html | automated, testdriver, reftest | covered |
| SW-96 | [#animation](https://arronei.github.io/HTML-Additions/switch-element/spec/#animation) | By default the content of one side fades out as the other's fades in. | rendering.html: "only the side for the current state shows, even when it is longer than the thumb"; switch-position.html: "the transition of switch-position moves every part in step" | automated | covered |
| SW-97 | [#example-sliding](https://arronei.github.io/HTML-Additions/switch-element/spec/#example-sliding) | A page can slide the track with the example's rules. | rendering.html: "a sliding track, as in the example" | automated | covered |
| SW-98 | [#animation](https://arronei.github.io/HTML-Additions/switch-element/spec/#animation) | The default transition doesn't run when the user prefers reduced motion, and the state changes at once. | switch-position.html: "the default transition runs unless the user prefers reduced motion" | automated, manual | covered (checked in the setting that the browser runs with; [manual/appearance-manual.html](manual/appearance-manual.html) step 5) |
| SW-99 | [#edge-side-widths](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-side-widths) | Wide enough for the longer side plus the thumb, with the same size on and off. | rendering.html: "the switch keeps its size when the state changes", "the switch is wide enough for the longer side plus the thumb, whichever that is" | automated | covered |
| SW-100 | [#edge-side-widths](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-side-widths) | The shorter content is centered in its side. | rendering.html: "the shorter content is centered beside the thumb" | automated | covered |
| SW-101 | [#edge-thumb-height](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-thumb-height) | At rest, the side in use of a sliding track fills the switch, all around a thumb of any size. | rendering.html: "a sliding track, as in the example" | automated | covered |
| SW-102 | [#edge-side-widths](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-side-widths) | Never wider than the space it is in; the content ends in an ellipsis and doesn't wrap. | rendering.html: "a switch is never wider than its container", "content that doesn't fit doesn't wrap"; reftests/ellipsis.html | automated, reftest | covered |
| SW-103 | [#edge-long-side](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-long-side) | The side that isn't in use is transparent. | rendering.html: "only the side for the current state shows, even when it is longer than the thumb" | automated | covered |
| SW-104 | [#edge-direction](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-direction) | On is at the end of the line in all ten combinations of writing mode and direction. | rendering.html: "on is at the end of the line in every writing mode and direction"; drag-position.html: "the thumb follows the pointer in sideways-lr ltr" | automated, testdriver | covered |
| SW-105 | [#edge-empty](https://arronei.github.io/HTML-Additions/switch-element/spec/#edge-empty) | A switch with no content has a minimum size, and its parts are drawn. | rendering.html: "an empty switch is drawn, and its states differ", "a switch is inline" | automated | covered |
| SW-106 | [#telling-apart](https://arronei.github.io/HTML-Additions/switch-element/spec/#telling-apart) | A user agent must make on and off look different without relying on color alone. | reftests/on-off.html; reftests/on-off-without-color.html; reftests/on-off-by-thumb.html | reftest, manual | partly: the reftests show a difference, and a person judges it: [manual/appearance-manual.html](manual/appearance-manual.html) steps 1 and 2 |
| SW-107 | [#telling-apart](https://arronei.github.io/HTML-Additions/switch-element/spec/#telling-apart) | "… including in forced colors mode" | — | manual | partly: no WebDriver command turns forced colors on; [manual/appearance-manual.html](manual/appearance-manual.html) step 3, and the native demo |
| SW-108 | [#telling-apart](https://arronei.github.io/HTML-Additions/switch-element/spec/#telling-apart) | "… and in print." | reftests/on-off-print.html | reftest, manual | partly: this repository's runner takes the print reftest's picture on screen; [manual/appearance-manual.html](manual/appearance-manual.html) step 4 |
| SW-109 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/switch-element/spec/#default-style-sheet) | "Expected to apply rules like these": every part can be restyled by the page, and the rules reach only the parts of a switch. | rendering.html: "a page can restyle every part"; reftests/parts-as-boxes.html | automated, reftest | covered (the colors and sizes "can follow the platform", so the new subtests don't check them) |
| SW-110 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/switch-element/spec/#default-style-sheet) | The switch claims a finger's movement along its inline axis, in vertical writing too, and leaves the rest to scrolling. | dragging.html: "a finger can drag a horizontal switch", "a finger can drag a vertical switch", "a finger that moves across the switch scrolls the page" | testdriver | covered (open issue; tested as written) |
| SW-111 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/switch-element/spec/#default-style-sheet) | `accent-color` is used in place of `AccentColor`. | reftests/accent-color.html | reftest | covered |
| SW-112 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/switch-element/spec/#default-style-sheet) | "… and a color that contrasts with it in place of `AccentColorText`." | — | manual | partly: by eye, in the native demo |
| SW-113 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | A switch has the `switch` role, without a `role` attribute. | accessibility.html: "the role is switch, and the name comes from the label", "the role and the name are the same in both states, and the parts are presentational", "a switch needs no attributes to be exposed and focusable" | testdriver | covered |
| SW-114 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | Its state is exposed as `aria-checked` would expose it. | — | manual | partly: WebDriver reads the role and the name, not the state; [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) steps 1 and 2 |
| SW-115 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | Its name comes from `aria-labelledby`, `aria-label`, its labels, or `title`, and never from its content. | accessibility.html: "where the name comes from", "the words on the switch are not its name", "the role is switch, and the name comes from the label", "the role and the name are the same in both states, and the parts are presentational" | testdriver | covered |
| SW-116 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | `on`, `off`, and `thumb` are presentational. | accessibility.html: "the role and the name are the same in both states, and the parts are presentational" | testdriver, manual | covered ([manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 3 is what a screen reader says) |
| SW-117 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | The user agent ignores `aria-checked`. | accessibility.html: "aria-checked has no effect on the state" | testdriver, manual | partly: the subtest shows that the control's state doesn't change; what is exposed is [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 4 |
| SW-118 | [#accessibility](https://arronei.github.io/HTML-Additions/switch-element/spec/#accessibility) | Authors must not use `aria-checked`, and every switch needs a name. | — | — | untestable: advice to authors |
| SW-119 | [#html-changes](https://arronei.github.io/HTML-Additions/switch-element/spec/#html-changes) | SVG's `switch` element stays as it is (non-normative, but a likely mistake). | idl.html: "SVG's switch element stays as it is" | automated | covered |

## Changes to existing subtests (approved by the owner on 2026-12-24)

No subtest was renamed or removed. (dragging.html also got a long timeout, and forms.html got static markup, `#table`, for a new subtest about the parser.)

| Subtest | Before | Now | Why |
| --- | --- | --- | --- |
| rendering.html "on is at the right in left-to-right text" and "on is at the end of the line in other directions" | The thumb had to be less than 4px from the edge of the switch. | The thumb has to be nearer to that edge than to the other one. | **Loosened.** The spec says: "The user agent is expected to apply rules like these. The colors and sizes can follow the platform" (#default-style-sheet). |
| dragging.html "dragging toward on turns it on, left to right", "… right to left", and "… vertical" | The pointer left the window. | The switch has a margin of 30px. | WebDriver may answer a move out of the viewport with a "move target out of bounds" error. The assertions are the same. |
| dragging.html "the thumb follows the pointer, and the state changes when it is let go" | It read `switch-position`, or else the polyfill's `--switch-position`, in a `pointermove` listener. | It reads the position through another property, while the pointer rests at each point. | **Loosened** in when it reads. The spec says: "Whether the thumb moves before or after the page gets the pointer event is up to the user agent" (#dragging). The expected positions are the same. |

## Expected failures with the polyfill

141 of 208 subtests pass with the polyfill. The 67 in [expected-failures.json](../polyfill/expected-failures.json) were sorted with a script that can do
more: the [reference model](#mutation-check) passes 205, all but the first one here. So only that one is impossible in script.

**Limit of script** (1): no script could pass.

- activation.html "the events of a click and of Space are trusted": an event that script dispatches is never trusted.

**Polyfill gap** (37): script could do it, and the polyfill doesn't.

- idl.html "the setters run custom element reactions, and a defined class can be constructed"; switch-position.html
  "switch-position takes a number"; switch-position.html "the specified value is not clamped"; switch-position.html
  "the computed value is clamped"; switch-position.html "revert goes back to the thumb position of the state";
  switch-position.html "switch-position is interpolated by computed value"; switch-position.html "the default
  transition runs unless the user prefers reduced motion"; rendering.html "::slider-thumb parses"; drag-position.html
  "a drag overrides an important declaration in the style attribute"; switch-position.html "switch-position() is valid
  wherever a number is": `switch-position` is a registered custom property, not a CSS property, and `::slider-thumb`
  is `::before`.

  The names are rewritten in `<style>` elements and in selectors that script uses, but not in `style` attributes,
  `CSS.supports()`, or `getComputedStyle()`, and the stand-in is not clamped and not reset by `revert`, and is taken
  to be valid everywhere.

  The interfaces aren't classes that a page can extend, and the setters aren't `[CEReactions]`.
- forms.html "switches are submitted in tree order with the other controls"; forms.html "a real submission has the
  switches in tree order"; forms.html "a switch is a listed element"; forms.html "constraint validation"; forms.html
  "the parser sets the form owner"; idl.html "a switch is in form.elements"; idl.html "custom validity"; idl.html "the
  validation members"; idl.html "the members of the interfaces"; idl.html "labels is a live NodeList": the `formdata`
  listener appends at the end, and it could rebuild the list in order.

  `form.elements`, the form owner that the parser gives, a live `labels`, and constraint validation could be done with
  wrapped getters.
- activation.html "stopping the click's propagation does not stop the events"; activation.html "a click on a switch that is not connected changes the state and fires no input or change": the polyfill works in a listener on `window`, which a stopped or disconnected click doesn't reach. It could wrap `click()` and `dispatchEvent()`.
- state.html "the state follows the attribute at once"; state.html "a clone copies the state and the dirty flag"; state.html "cloning an ancestor copies the state too": a `MutationObserver` sees a changed attribute a microtask late, and only in the document, and only `cloneNode()` on the switch itself copies the state. More DOM methods could be wrapped.
- accessibility.html "a switch needs no attributes to be exposed and focusable": the role and `tabindex` are written as real attributes, which the page can see.
- dragging.html "a drag released inside the switch fires one click, the same as a press does"; dragging.html "a drag released outside the switch fires one click, the same as a press does": the polyfill dispatches its own `click` after a drag, with other properties than the browser's. The model lets the browser's own click through.
- rendering.html "text directly inside a switch is not rendered"; reftests/unrendered-content.html: CSS can't select text. Script could move it out of sight.
- dragging.html "a finger can drag a vertical switch": `touch-action` is always the one for horizontal text.
- state.html "a browser that restores a checkbox restores a switch": nothing is saved. `sessionStorage` or `history.state` would do it.
- activation.html "a switch in a shadow tree": only the document is observed. `attachShadow()` could be wrapped.
- dragging.html "dragging the thumb of a switch in a draggable element doesn't start a drag and drop"; dragging.html "dragging the thumb of a switch that is draggable itself doesn't start a drag and drop"; dragging.html "dragging the thumb of a switch with a picture in its thumb doesn't start a drag and drop"; dragging.html "dragging the thumb of a switch in selected text doesn't start a drag and drop": the browser's own drag and drop starts and cancels the pointer. Canceling `dragstart` would stop it.

**Polyfill bug** (29): the polyfill does something the spec rules out.

- activation.html "the click can be canceled anywhere on its path"; activation.html "which events from script activate a switch": the listener on `window` runs before one that the page adds there later, and takes any event named `click`, not only a `MouseEvent`.
- activation.html "Enter presses the default button of the form"; activation.html "Enter does what it does on a checkbox when the default button is disabled"; activation.html "Enter does nothing in a form with no submit button, or with no form": Enter misses image buttons, which `form.elements` leaves out, picks a disabled default button where the browser's checkbox picks the next one, and submits a form that has no submit button.
- drag-position.html "a drag starts from the thumb position that the page's own style gives"; drag-position.html "a drag can start while the thumb is still moving"; drag-position.html "the thumb stays under the pointer when the page's style changes how far it travels"; drag-position.html "a drag starts from where the thumb was when the pointer was pressed"; drag-position.html "the thumb stays under the pointer when the page moves it with translate"; drag-position.html "the thumb stays under the pointer in a switch that is drawn larger, with scale"; drag-position.html "the thumb stays under the pointer in a switch that is drawn larger, with zoom"; drag-position.html "a switch whose thumb doesn't travel can be clicked but not dragged": a drag starts from the state, not from the thumb's place, and the travel is taken to be the inner size minus the thumb, whatever the page's style does, and without `scale` or `zoom`.
- dragging.html "a drag ends when the switch is disabled"; dragging.html "a drag ends when a fieldset around the switch is disabled"; dragging.html "a drag ends when the switch is removed"; dragging.html "a drag ends when the switch is removed and put back at once"; dragging.html "a drag ends when script turns the switch on"; dragging.html "a drag ends when script turns the switch on and off again at once"; dragging.html "a drag ends when script adds the checked attribute, which turns the switch on"; dragging.html "a drag ends when script clicks the switch"; dragging.html "a drag ends when a form reset turns the switch on"; dragging.html "a drag ends when the user presses Space": nothing but the pointer ends a drag: not disabling or removing the switch, or a change of its state.
- idl.html "SVG's switch element stays as it is": the style sheet has no namespace, so its rules reach the children of SVG's `switch`.
- rendering.html "the thumb is in front of the sides also when it comes first in the switch"; rendering.html "both sides are as high as the whole switch in horizontal-tb"; rendering.html "both sides are as high as the whole switch in vertical-rl"; rendering.html "a sliding track, as in the example"; rendering.html "only the first on and the first off in a thumb are used": the style sheet is the one from before the spec's was corrected: the thumb has no `z-index`, `align-items: center` makes the sides only as high as their text, and every `on` and `off` in a thumb is shown.

The four failures listed before this work are polyfill gaps: activation.html "stopping the click's propagation does not stop the events",
forms.html "switches are submitted in tree order with the other controls", and idl.html "a switch is in form.elements" and "custom validity".

## Mutation check

The polyfill fails 67 subtests, so wrong implementations were made from a reference model instead: a separate script,
outside this repository, that wraps the DOM methods and does everything the spec asks but trusted events. It passes
207 of 208, in a window of 1024x768 and of 800x600.

The last one, activation.html "the events of a click and of Space are trusted", passes when the browser's own checkbox
stands in for the switch. Each row is one tempting mistake, with a subtest that fails for it. A mistake was run only
against the test files for its part of the spec:

| Wrong implementation | A subtest that catches it |
| --- | --- |
| A change of the state by script or a reset doesn't end a drag, and the state at the release is compared | dragging.html "a drag ends when script turns the switch on" |
| Only script ends a drag, and not a form reset | dragging.html "a drag ends when a form reset turns the switch on" |
| A change through the checked attribute doesn't end a drag | dragging.html "a drag ends when script adds the checked attribute, which turns the switch on" |
| Space during a drag doesn't end it | dragging.html "a drag ends when the user presses Space" |
| A thumb that doesn't travel is taken to travel 1px | drag-position.html "a switch whose thumb doesn't travel can be clicked but not dragged" |
| A click() from script doesn't end a drag | dragging.html "a drag ends when script clicks the switch" |
| Setting checked ends a drag also when nothing changes | dragging.html "a drag goes on when script sets checked to the state the switch has" |
| Adding the checked attribute ends a drag also when the state is dirty | dragging.html "a drag goes on when script adds the checked attribute, and the state is dirty" |
| Whether the state changed is seen when the pointer moves on, so a change and back is missed | dragging.html "a drag ends when script turns the switch on" |
| After a drag that ended early, the release is an ordinary click, as HTML has it for a checkbox with switch | dragging.html "a drag ends when script turns the switch on" |
| After a drag that ended early, a click still fires at the element where the pointer is released | dragging.html "a drag ends when a form reset turns the switch on" |
| A drag that ended early leaves the thumb where it was until the release | dragging.html "a drag ends when the switch is disabled" |
| Any mouse button drags | dragging.html "the middle button doesn't drag the thumb" |
| A press of another button is a click | dragging.html "the middle button doesn't drag the thumb" |
| The browser starts a drag and drop of what is around or in the switch | dragging.html "dragging the thumb of a switch in a draggable element doesn't start a drag and drop" |
| Only an ancestor with draggable is kept from drag and drop | dragging.html "dragging the thumb of a switch that is draggable itself doesn't start a drag and drop" |
| The switch keeps everything around it from drag and drop | dragging.html "dragging the thumb of a switch in a draggable element doesn't start a drag and drop" |
| The drag starts from where the thumb is when the pointer has moved far enough, not when it was pressed | drag-position.html "a drag starts from where the thumb was when the pointer was pressed" |
| The distance is measured from where the pointer had moved far enough | dragging.html "a press that starts elsewhere is not a drag" |
| The small distance is taken off the distance moved | drag-position.html "a drag of a switch that is on starts from 1" |
| The travel is measured in the layout, without transforms | drag-position.html "the thumb stays under the pointer in a switch that is drawn larger, with scale" |
| A switch in a disabled fieldset can be dragged | dragging.html "the thumb of a disabled switch doesn't follow the pointer" |
| A finger that is dragging loses the switch when it leaves it | dragging.html "dragging toward on turns it on, left to right" |
| The sides are only as high as their text | rendering.html "both sides are as high as the whole switch in horizontal-tb" |
| The sides stretch, with their content at the top | rendering.html "both sides are as high as the whole switch in horizontal-tb" |
| The thumb is at the top of a high switch | rendering.html "both sides are as high as the whole switch in horizontal-tb" |
| The thumb is in front of what the page puts over the switch | rendering.html "the thumb stays behind what the page puts over the switch" |
| A thumb that comes first is behind the sides | rendering.html "the thumb is in front of the sides" |
| Only the thumb that the browser draws has a z-index | rendering.html "the thumb is in front of the sides" |
| Every on and off in a thumb is shown | rendering.html "only the first on and the first off in a thumb are used" |
| Only the first child of a thumb is shown | rendering.html "only the first on and the first off in a thumb are used" |
| The room for the thumb is at the right of the on side in every direction | rendering.html "on is at the end of the line in other directions" |
| switch-position() is valid only inside calc() | switch-position.html "switch-position() takes no arguments" |
| switch-position() is substituted late, so it is valid everywhere | switch-position.html "switch-position() is valid wherever a number is" |
| Canceling the click leaves the dirty flag true, as on a checkbox | activation.html "canceling the click puts the dirty flag back too" |
| Enter submits a form with no submit button | activation.html "Enter does nothing in a form with no submit button, or with no form" |
| Space works when the key is pressed | activation.html "Space works when the key is released" |
| A reset fires input and change | forms.html "a reset goes back to the checked attribute" |
| A drag inside a label also counts as a click on the label | dragging.html "a drag can start anywhere on the switch, also inside a label" |
| A page that cancels pointerdown can't stop the drag, but one that cancels click keeps the thumb | dragging.html "canceling the click after a drag puts the thumb and the state back" |
| The checked setter doesn't set the dirty flag | state.html "the state follows the attribute until it is changed" |
| The state is the attribute, as open on details | forms.html "a reset goes back to the checked attribute" |
| Canceling the click flips the state again instead of restoring it | activation.html "canceling the click goes back to the state from before it, whatever a listener set" |
| A clone gets the state but a clean dirty flag | state.html "a clone copies the state and the dirty flag" |
| A clone starts from its attribute | state.html "a clone has the same state" |
| :default matches a switch that is on | state.html "setting checked changes the state and fires no events" |
| Every legend of a disabled fieldset is exempt | state.html "which switches are disabled" |
| The state isn't restored when the user goes back | state.html "a browser that restores a checkbox restores a switch" |
| The state changes after the click event, as on a toggle button | activation.html "a click changes the state, then fires click, input, and change" |
| A switch that isn't connected fires input and change | activation.html "a click on a switch that is not connected changes the state and fires no input or change" |
| A switch that isn't connected can't be activated | activation.html "a click on a switch that is not connected changes the state and fires no input or change" |
| Whether it is connected is checked before each event | activation.html "a switch that a listener removes" |
| input isn't composed | activation.html "what kind of events input and change are" |
| Any event named click activates it | activation.html "which events from script activate a switch" |
| Enter changes the state | activation.html "Enter submits the form and leaves the state alone" |
| A disabled switch is focusable | activation.html "a disabled switch does nothing" |
| A drag starts from the state, not from where the thumb is | drag-position.html "a drag starts from the thumb position that the page's own style gives" |
| The movement is divided by the length of the switch, not by the thumb's travel | drag-position.html "a drag of a switch that is on starts from 1" |
| The travel is the switch minus the thumb, whatever the page's style | drag-position.html "the thumb stays under the pointer when the page's style changes how far it travels" |
| The movement is added step by step, so what was past the end is lost | drag-position.html "the thumb position stays between 0 and 1" |
| Exactly 0.5 counts as off | drag-position.html "off, and released at 0.5: on" |
| Any drag flips the switch | drag-position.html "off, and released at 0.49: off" |
| The state changes while the thumb is dragged past the middle | dragging.html "letting go on the side it came from changes nothing and fires no click" |
| A drag fires its own click and leaves the browser's | dragging.html "letting go on the side it came from changes nothing and fires no click" |
| A drag released outside leaves the click at the common ancestor | dragging.html "dragging toward on turns it on, left to right" |
| A drag back to the start still clicks when released on the switch | drag-position.html "off, and released at 0.49: off" |
| The drag ends when the pointer leaves the switch | drag-position.html "the thumb position changes by the distance moved, divided by the distance the thumb travels" |
| Movement in any direction starts a drag | dragging.html "movement across the inline axis is not a drag" |
| Disabling the switch doesn't end a drag | dragging.html "a drag ends when the switch is disabled" |
| Only the disabled attribute ends a drag, not a fieldset | dragging.html "a drag ends when a fieldset around the switch is disabled" |
| Removing the switch and putting it back doesn't end a drag | dragging.html "a drag ends when the switch is removed and put back at once" |
| The override of a drag loses to an important declaration | drag-position.html "a drag overrides an important declaration" |
| The page's transition runs during a drag | drag-position.html "during a drag there is no transition" |
| After a drag the thumb starts from its old place | drag-position.html "after a drag that turns the switch on, the thumb moves on from where it was released" |
| sideways-lr runs downward | drag-position.html "the thumb follows the pointer in sideways-lr ltr" |
| touch-action is pan-y in vertical writing too | dragging.html "a finger can drag a vertical switch" |
| touch-action is none | dragging.html "a finger that moves across the switch scrolls the page" |
| After a drag the next press is ignored | dragging.html "when the pointer is canceled, the state stays as it is" |
| Switches come last in the form data | forms.html "switches are submitted in tree order with the other controls" |
| A switch in a datalist is submitted, as Chromium does with a checkbox | forms.html "which switches are submitted, and with what value" |
| A switch that is off submits name=off | forms.html "a switch that is on is submitted, and one that is off is not" |
| An empty value attribute submits on | forms.html "which switches are submitted, and with what value" |
| Switches with one name are a radio group | forms.html "switches with the same name are not a group" |
| A reset doesn't clear the dirty flag | forms.html "after a reset, the state follows the attribute again" |
| A reset skips disabled switches | forms.html "which switches a reset resets, and when" |
| required applies | forms.html "constraint validation" |
| A custom error doesn't block the form | idl.html "custom validity" |
| A disabled switch takes part in constraint validation | idl.html "the validation members" |
| new HTMLSwitchElement() works | idl.html "the interface objects, whose constructors throw when called directly" |
| value is on for an empty attribute | idl.html "value is "on" when there is no value attribute" |
| type is checkbox | idl.html "the elements have their interfaces" |
| labels is a new static list each time | idl.html "labels is a live NodeList" |
| The rules for the children reach SVG's switch | idl.html "SVG's switch element stays as it is" |
| switch-position isn't clamped | switch-position.html "the computed value is clamped" |
| switch-position isn't inherited | rendering.html "only the side for the current state shows, even when it is longer than the thumb" |
| switch-position takes percentages | switch-position.html "switch-position takes a number" |
| switch-position isn't interpolated | rendering.html "switch-position can be animated" |
| switch-position() in switch-position reads the parent's value | switch-position.html "switch-position() in switch-position itself is invalid at computed-value time" |
| There is no transition by default | switch-position.html "the default transition runs unless the user prefers reduced motion" |
| The switch is as wide as the side in use | rendering.html "the switch keeps its size when the state changes" |
| Long content wraps | rendering.html "content that doesn't fit doesn't wrap" |
| Long content is cut off with no ellipsis | reftests/ellipsis.html |
| The switch doesn't clip | rendering.html "a sliding track, as in the example" |
| Text directly inside the switch is shown | rendering.html "text directly inside a switch is not rendered" |
| The last child of a kind is used | rendering.html "only the first of each part is shown" |
| The content is under the thumb | rendering.html "the content is beside the thumb, not under it" |
| The shorter content isn't centered | rendering.html "the shorter content is centered beside the thumb" |
| ::slider-thumb is drawn next to a thumb element | rendering.html "::slider-thumb exists only when there is no thumb element" |
| On is at the right and the bottom in every direction | rendering.html "on is at the end of the line in every writing mode and direction" |
| On and off differ only in color | rendering.html "on is at the right in left-to-right text" |
| The track changes color at once and doesn't follow the position | switch-position.html "the track and the thumb follow switch-position" |
| accent-color is ignored | reftests/accent-color.html |
| The name can come from the content | accessibility.html "the role is switch, and the name comes from the label" |
| The role is checkbox | accessibility.html "the role is switch, and the name comes from the label" |
| An author's aria-checked sets the state | accessibility.html "aria-checked has no effect on the state" |
| The user agent writes role and tabindex attributes | accessibility.html "a switch needs no attributes to be exposed and focusable" |

116 wrong implementations, all caught. These weren't caught at first and led to new assertions: canceling the click by flipping the state again, movement across the
switch that starts a drag, a drag that starts from where a moving thumb is when the pointer moves, and a click somewhere else when a drag that ended early is
released outside the switch.

One more variant is right, and shows what the tests allow: the model with a Material-like look (a 2px border, 6px of padding, a 20px thumb). It fails only the model's one subtest and reftests/accent-color.html, because its color is fixed and the spec asks for `accent-color`.

## Ambiguities

Where the spec is silent or leaves something to the implementer. None of these is tested, except where it says so. 

1. **A page that cancels `pointerdown` or `mousedown`.** Nothing says whether that stops the thumb from being dragged. Recommended: say that it doesn't, or that it does.
2. **A `click` event from script on a disabled switch.** `click()` does nothing, but nothing is said about `dispatchEvent(new MouseEvent('click'))`. Recommended: a note that says it is as for a checkbox.

These were unclear in an earlier version of the spec, and are settled and tested now: the size of the sides across the
line, what the distance of a drag is measured from and divided by, a thumb that comes first, a change of the state
during a drag, which button drags, drag and drop, several `on` or `off` elements in a thumb, where `switch-position()`
is valid, a thumb that doesn't travel, and when the thumb moves.

For three of them the spec differs from HTML's checkbox on purpose, or says what HTML does: a canceled `click` puts
the dirty flag back, which HTML doesn't do; Enter does nothing in a form with no submit button, as in HTML; and after
a drag that ended early the release fires no `click`, where HTML handles the rest of the press "as if the user had not
dragged the thumb".
