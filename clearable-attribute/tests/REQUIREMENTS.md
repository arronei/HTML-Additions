# Clearable attribute: requirements and tests

Every testable requirement in the [Clearable Attribute
spec](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/), section by section, with the subtests that
check it: explicit "must" statements, and what the spec states as plain declaratives (definitions, algorithm steps,
the IDL, rendering, the style sheet, the accessibility mapping).

The introduction, "For later", the alternate proposals, and the open issues aren't rows. The table follows the spec as
of commit ff33ef8 (2026-12-23), which puts a select's cross between the selected option and the arrow.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js clicks and keys, run by `tools/run-tests.mjs`)
- **reftest** (a page that must look like its reference)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 94 requirements.

- **78 covered**
- **14 partly** (by eye, or in part)
- **0 gaps**
- **1 untestable**
- **1 n/a**

Before this work there were 68 subtests in 7 files, and 19 of them passed in stock Chromium. Now there are 238 in 20 files
(4 of them reftests), and none passes without the feature, so [baseline-passes.json](baseline-passes.json) is empty. There are 4
manual pages. With the polyfill 186 pass and 52 are expected failures.

No browser implements the spec yet. See [What was run against what](#what-was-run-against-what) for how far the tests themselves are proven.

Subtest names are quoted exactly; "…" stands for part of a name.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| CL-1 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | `clearable` is a boolean attribute of `input`, `textarea`, and `select`: present with any value, it applies. | types.html: "the type attribute in another case, and clearable=\"false\""; idl.html: "clearable reflects the clearable content attribute" | testdriver | covered |
| CL-2 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | It applies to the Text, Search, Telephone, URL, Email, Password, Date, Month, Week, Time, Local Date and Time, and Number states. | types.html: the 12 "type=…: the clear button empties the control", "an unknown type is the Text state, so it has a clear button" | testdriver | covered |
| CL-3 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | It applies to the File Upload state. | file.html: "clicking the clear button removes the selected files" | testdriver | covered |
| CL-4 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | In every other state it does nothing (checkbox, radio, range, color, the buttons, image, hidden). | types.html: the 9 "type=…: no clear button, until the type changes to text", "type=range: the attribute does nothing", "type=checkbox: the attribute does nothing" | testdriver | covered |
| CL-5 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | In the Rating state the rating input proposal says what it does. | — | — | n/a: the rating input tests |
| CL-6 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | It always applies to a `textarea`. | textarea.html: "clicking the clear button empties a textarea, fires input then change, and focuses it" | testdriver | covered |
| CL-7 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | It applies to a `select` that is a list box (`multiple`, or a display size above 1), or that has an empty option. | select.html: "a list box is cleared by deselecting every option", "a select with a display size above 1 is a list box", "a drop-down select with no empty option has no clear button" | testdriver | covered |
| CL-8 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | Empty: a file control with no selected files; a text control with an empty value; a `textarea` with an empty raw value. | clear.html: "an empty control shows no clear button"; textarea.html: "an empty textarea shows no clear button, and one that holds a line break does"; keyboard.html: "Delete clears only the focused file control, and only while its button is shown" | testdriver | covered |
| CL-9 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | Not empty: a control whose value is empty but that shows a partial entry the user typed (note: a date with a day and month). | types.html: "type=number: a partial entry is not empty, and is cleared", "type=date: a partial entry is not empty, and is cleared", "type=time: a partial entry is not empty, and is cleared", "type=datetime-local: a partial entry is not empty, and is cleared" | testdriver | covered |
| CL-10 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | Empty: a `select` with no option selected, or whose only selected option is its empty option. | select.html: "a select showing its empty option has nothing to clear", "a drop-down select with no option selected has nothing to clear", "with two options that have an empty value, the empty option is the first" | testdriver | covered |
| CL-11 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | The button is shown only while the element is mutable: not disabled, also through a `fieldset`, and not read-only. | clear.html: "a read-only or disabled control shows no clear button", "the button follows a fieldset being enabled and a control becoming read-only"; textarea.html: "a textarea without the attribute, read-only, or disabled has no clear button"; file.html: "a file control without the attribute, or disabled, keeps its files"; select.html: "a select without the attribute, or disabled, is not cleared" | testdriver | covered |
| CL-12 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | A `select` is never read-only; `readonly` doesn’t apply to a file control (HTML), so both stay mutable. | select.html: "a readonly attribute does nothing on a select"; file.html: "a readonly attribute, which does not apply to a file control, does not hide the button" | testdriver | covered |
| CL-13 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | The button may be left out on an autofilled control, or where the user agent draws an icon of its own; the slot is kept. | — | — | untestable: an optional "may", and nothing web-exposed autofills |
| CL-14 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | `required` does not hide the button, and the control is then invalid. | clear.html: "a required control still has its clear button", "a required type=date still has its clear button", "a required type=number still has its clear button", "a required type=search still has its clear button", "a required type=time still has its clear button"; file.html: "a required file control still has its clear button"; select.html: "a required select is cleared too"; textarea.html: "required, form reset, and script-set values" | testdriver | covered |
| CL-15 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | Without the attribute the spec changes nothing. | clear.html: "without the attribute a text control has no clear button", "adding and removing the attribute adds and removes the button"; files.html: "without clearable there is no file list, and no file is removed" | testdriver | covered |
| CL-16 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | With it there is exactly one clear button, in place of any of the user agent’s own. | pointer.html: "type=search: there is exactly one clear button, in the slot at the end, and no other beside it", "type=text: there is exactly one clear button, in the slot at the end, and no other beside it", "type=password: there is exactly one clear button, in the slot at the end, and no other beside it" | testdriver | covered |
| CL-17 | [#the-clearable-attribute](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clearable-attribute) | `::clear-icon { display: none }` hides the button. | styling.html: "::clear-icon { display: none } takes the button away" | testdriver | covered |
| CL-18 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Clear step 1: return if the button is not shown. | clear.html: "an empty control shows no clear button", "a read-only or disabled control shows no clear button"; select.html: "a select showing its empty option has nothing to clear" | testdriver | covered |
| CL-19 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 2: fire `beforeinput`, an `InputEvent` that bubbles, is cancelable and composed, with inputType `deleteContent` and data null, before anything changes. | events.html: the 7 "…: beforeinput fires first, with its attributes, while the control still holds its content"; also clear.html, file.html, select.html, and textarea.html: "…: a clear fires a cancelable beforeinput first, with the input type deleteContent" | testdriver | covered |
| CL-20 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 2: its `dataTransfer` holds the files about to be removed for a file control, and is null otherwise. | events.html: the same 7; files.html: "beforeinput carries the files about to be removed"; file.html: "files set by script are the ones a clear removes" | testdriver | covered |
| CL-21 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 3: a canceled `beforeinput` keeps the content, and nothing else happens. | clear.html: "a text control: canceling beforeinput stops the clear"; file.html: "a file control: canceling beforeinput stops the clear"; select.html: "a select: canceling beforeinput stops the clear"; textarea.html: "a textarea: canceling beforeinput stops the clear" | testdriver | covered |
| CL-22 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 4: return if a listener made the button no longer shown; go on if it is still shown. | events.html: the 7 "…: a beforeinput listener that disables the control stops the clear", "a beforeinput listener that makes the control read-only stops the clear", "a beforeinput listener that empties the control stops the clear", "a beforeinput listener that removes the attribute stops the clear", "a beforeinput listener that changes the type to one the attribute does not apply to stops the clear", "a beforeinput listener that sets another value does not stop the clear" | testdriver | covered |
| CL-23 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 5, file: empty the list of selected files. | file.html: "every file of a multiple control is removed" | testdriver | covered |
| CL-24 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 5, `input`: discard a partial entry, set the value to the empty string, and set the dirty value flag. | types.html: the 4 "…: a partial entry is not empty, and is cleared"; clear.html: "clearing sets the dirty value flag, so a new value attribute does not bring a value back" | testdriver | covered |
| CL-25 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 5, `textarea`: empty the raw value and set the dirty value flag. | textarea.html: "clearing sets the dirty value flag of a textarea" | testdriver | covered |
| CL-26 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 5, `select`: deselect every option, then select the empty option, if any. | select.html: "Delete takes a drop-down select back to its empty option", "a list box deselects an option with an empty value, and a disabled one" | testdriver | covered |
| CL-27 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 5, `select`: set the dirtiness of the options whose selectedness changed, and only of those. | select.html: "clearing sets the dirtiness of the option it deselects", "clearing leaves the dirtiness of the other options alone" | testdriver | covered |
| CL-28 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Step 6: the focusing steps run, before `input` and `change`. | events.html: "the control has focus by the time input fires"; clear.html: "clicking the clear button empties the control, fires input then change, and focuses the control" | testdriver | covered |
| CL-29 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Steps 7–8: `input` (InputEvent, bubbles, composed, `deleteContent`), then `change` (bubbles only), once each, on the emptied control. | events.html: the 7 "…: input and change fire with their attributes, on the emptied control", "in a shadow tree, beforeinput and input reach the host, and change does not"; clear.html: "the events bubble, and the value is already empty when they fire" | testdriver | covered |
| CL-30 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Derived: events the user agent fires are trusted; the clear commits, so leaving the control fires no second `change`. | events.html: "the events of a clear are trusted", "clearing typed text fires change once, and leaving the control fires no other" | testdriver | covered |
| CL-31 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | A click or tap on the shown button clears; a press or release elsewhere, `click()`, and a click on the label don’t. | pointer.html: "a press on the clear button that is released on the text does not clear", "a press on the text that is released on the clear button does not clear", "a click on the label of a control does not clear it"; clear.html: "a click on the text does not clear", "click() on the control does not clear it" | testdriver | covered |
| CL-32 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The click does not move the text cursor. | pointer.html: "a click on the clear button does not move the text cursor" | testdriver | covered |
| CL-33 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The click does not open a date picker. | pointer.html: "type=date: a click on the clear button does not open the picker", "type=time: a click on the clear button does not open the picker", "type=datetime-local: a click on the clear button does not open the picker"; manual/interaction-manual.html step 2 | testdriver + manual | covered (through `:open`, which HTML defines for an open picker) |
| CL-34 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The click does not open a file picker. | click-hides-button.html: the 3 "a click listener that … leaves the file picker closed", "the same for a control with a file list"; manual/interaction-manual.html step 1; native demo | testdriver + manual | partly: automated only where a click listener hides the button, through the user activation that opening a picker consumes |
| CL-35 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Undo: clearing should be one step. | keyboard.html: "a text control: clearing is one step in the undo history (should)", "a textarea: clearing is one step in the undo history (should)"; manual/interaction-manual.html step 5 | testdriver + manual | covered (a "should": PRECONDITION_FAILED, not FAIL, otherwise) |
| CL-36 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The button is not part of the tab order. | keyboard.html: the 6 "…: the clear button is not a tab stop" | testdriver | covered |
| CL-37 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The arrow keys do not reach it, and the editing keys of a text control are unchanged. | keyboard.html: "the arrow keys, Delete, and Backspace edit a text control as before" | testdriver | covered |
| CL-38 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Delete and Backspace clear a focused file control or `select` while the button is shown. | file.html: "Delete clears a focused file control", "Backspace clears a focused file control"; select.html: "Backspace takes a drop-down select back to its empty option"; keyboard.html: "Delete clears only the focused file control, and only while its button is shown" | testdriver | covered |
| CL-39 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | Script, a form reset, and autofill fire nothing new, and change whether the button is shown. | events.html: "emptying a control from script, or with a form reset, fires no events, while the button does"; clear.html: "a value set by script shows the clear button", "clearing sets the dirty value flag, and a form reset brings the value and the button back"; select.html: "after a form reset a select can be cleared again" | testdriver | covered (autofill isn’t: nothing web-exposed autofills) |
| CL-40 | [#select](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#select) | The empty option is the first option in the list of options (also in an `optgroup`) whose value is the empty string. | select.html: "with two options that have an empty value, the empty option is the first", "the empty option may have no value attribute, or be in an optgroup" | testdriver | covered |
| CL-41 | [#select](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#select) | A list box has no empty option. | select.html: "a select with a display size above 1 is a list box", "a list box deselects an option with an empty value, and a disabled one" | testdriver | covered |
| CL-42 | [#select](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#select) | The empty option may be disabled. | select.html: "the empty option may be disabled, and need not be the first option" | testdriver | covered |
| CL-43 | [#select](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#select) | `input` and `change` are fired once, in place of the select update notifications. | select.html: "Delete takes a drop-down select back to its empty option", "clicking the clear button of a list box deselects every option"; events.html: "a drop-down select: input and change fire with their attributes, on the emptied control" | testdriver | covered |
| CL-44 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | A file control with `multiple` and `clearable` has a file list; without either it has none. | file-list.html: "::file-list exists only on a file control with both multiple and clearable"; files.html: "without clearable there is no file list, and no file is removed" | automated + testdriver | covered |
| CL-45 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | It shows each file’s name, in order, in place of a count, each with a remove button. | file-list.html: "the box grows to fit the file list, one ::file-item for each file"; manual/rendering-manual.html step 5; native demo | automated + manual | partly: the names are drawn by the user agent |
| CL-46 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The remove buttons are shown while the clear button is. | file-list.html: "a disabled control shows no remove buttons" | testdriver | covered |
| CL-47 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The clear button stays, and clears every file. | file-list.html: "the control's own clear button stays beside the file list, and clears every file"; files.html: "with no active file, Delete clears every file" | testdriver | covered |
| CL-48 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | Remove step 2: `beforeinput`, with a `dataTransfer` that holds the file alone. | files.html: "removing one file fires the same events as a clear, with their attributes", "beforeinput carries the files about to be removed" | testdriver | covered |
| CL-49 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | Remove step 3: a cancel, or the file having left the list, stops it. | files.html: "canceling beforeinput keeps the file", "a beforeinput listener that replaces the files stops the removal"; click-hides-button.html: "a beforeinput listener that changes the type stops the removal"; file-list.html: "canceling beforeinput keeps the file whose remove button was clicked" | testdriver | covered |
| CL-50 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | Remove steps 4–7: only that file goes, the others keep their order, the control is focused, `input` and `change` fire. | file-list.html: "a click on a file's remove button removes that file"; files.html: "the down arrow reaches a file, and Delete removes that file alone", "removing one file fires the same events as a clear, with their attributes" | testdriver | covered |
| CL-51 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | A click on a remove button removes its file; removing the last leaves the control empty. | file-list.html: "a click on a file's remove button removes that file", "removing the last file with its remove button leaves the control empty" | testdriver | covered |
| CL-52 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The remove buttons are not tab stops. | keyboard.html: "a file control with a file list: the clear button is not a tab stop" | testdriver | covered |
| CL-53 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The active file is none when focus is gained or lost, and when the list is set or cleared. | files.html: "the active file is none again after the control loses focus", "the active file is none again after script sets the files", "the active file is none again after script clears the files" | testdriver | covered |
| CL-54 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The block-end arrow activates the first file, then the next, and stops at the last. | files.html: "the down arrow reaches a file, and Delete removes that file alone", "the down arrow does not go past the last file", "in a vertical writing mode the arrow keys follow the block axis" | testdriver | covered |
| CL-55 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The block-start arrow goes back, and from the first file to none. | files.html: "the up arrow moves back, and off the first file", "the up arrow does nothing while no file is active" | testdriver | covered |
| CL-56 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | Delete and Backspace remove the active file; the next one becomes active, or the one before, or none. | files.html: "after a file is removed the next one is active", "the down arrow does not go past the last file" | testdriver | covered |
| CL-57 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | The user agent must show which file is active, as it shows focus. | manual/rendering-manual.html step 5; native demo | manual | partly: how the row is drawn has no web-exposed API |
| CL-58 | [#adding-files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#adding-files) | A pick adds the files at the end, in the order picked, and fires `input` and `change` but no `beforeinput`. | manual/add-files-manual.html steps 1–2; native demo | manual | partly: testdriver.js can’t choose files in a picker |
| CL-59 | [#adding-files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#adding-files) | So does a drop. | manual/add-files-manual.html (the second control) | manual | partly: testdriver.js can’t drag files from the platform |
| CL-60 | [#adding-files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#adding-files) | The same file is skipped, and a pick that adds nothing fires nothing. | manual/add-files-manual.html step 3 | manual | partly: testdriver.js can’t choose files in a picker |
| CL-61 | [#adding-files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#adding-files) | Script that sets `files` or `value` replaces the list. | files.html: "files set by script replace the file list"; file.html: "files set by script are the ones a clear removes" | testdriver | covered |
| CL-62 | [#idl](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#idl) | `clearable` is a boolean IDL attribute that reflects, on the three interfaces. | idl.html: "HTMLInputElement has a clearable member", the 3 "…: clearable is a Web IDL attribute", the 3 "…: clearable converts to a boolean and reflects the content attribute", "clearable reflects in states where the attribute does not apply", "clearable is on input, textarea, and select elements only"; textarea.html: "clearable reflects on a textarea"; select.html: "clearable reflects on a select" | automated | covered |
| CL-63 | [#idl](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#idl) | `[CEReactions]`. | idl.html: the 3 "…: setting clearable runs custom element reactions" | automated | covered |
| CL-64 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | The slot is inside the element’s box, against the inline-end edge of its content box (left in right-to-left text, the bottom in vertical text). | pointer.html: "the slot is inside the content box, before the padding and the border", "in a vertical text field the clear button is at the bottom", "in a right-to-left textarea the clear button is on the left too"; clear.html: "in a right-to-left control the clear button is on the left"; types.html: "the slot is inside the content box, so a clearable control is no wider"; slot.html: "a clearable text control that shows its button is no wider than a plain one"; reftests/clear-icon.html | testdriver + reftest | covered |
| CL-65 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | It is as wide as the used inline size of `::clear-icon`, 1em by default. | slot.html: "the text of a textarea is laid out before a slot of 1em, which stays when the button is not shown"; pointer.html: "the slot is 1em wide in the font size of the control"; styling.html: "the inline size of ::clear-icon is the inline size of the slot" | automated + testdriver | covered |
| CL-66 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | It is there whether or not the button is shown, so the box doesn’t change size and the text doesn’t move. (Open for a drop-down `select`, ambiguity 1: the test sets its width.) | slot.html: the 5 "…: the box keeps its size when the button goes", "the text of a textarea is laid out before a slot of 1em, which stays when the button is not shown"; types.html: "the box is the same size with and without the button shown"; reftests/slot.html | automated + testdriver + reftest | covered |
| CL-67 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | The text is laid out before the slot and never under it. | reftests/slot.html; slot.html: "the text of a textarea is laid out before a slot of 1em, which stays when the button is not shown" | reftest + automated | covered |
| CL-68 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | So are the user agent’s own parts, such as a number’s arrows and a date’s calendar button. | manual/rendering-manual.html step 3; native demo | manual | partly: where they are drawn has no web-exposed API; the types.html clicks show that the cross isn’t under them |
| CL-69 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | In a `textarea` and a list box the button is at the block-start end of the strip. | textarea.html: "only the button, at the top of the slot, clears"; select.html: "clicking the clear button of a list box deselects every option"; reftests/clear-icon.html | testdriver + reftest | covered |
| CL-70 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | There the slot is before any scrollbar. | slot.html: "the slot of a textarea that scrolls is before the scrollbar"; manual/rendering-manual.html step 4 | testdriver + manual | covered where scrollbars take up space (the local runner hides them) |
| CL-71 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | A drop-down `select` shows the selected option, then the cross, then the arrow, at the very end of the box. | manual/rendering-manual.html step 2; native demo; with `base-select`, the next row | manual | partly: the arrow’s width differs between browsers, so a script can’t work out where the cross is |
| CL-72 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | With `appearance: base-select` too: the cross is between the author’s content and `::picker-icon`, and a click on it doesn’t open the picker. | select.html: "a base-select drop-down: a click just before the picker icon clears, and opens no picker", "a base-select drop-down: a click just before the picker icon clears, and opens no picker in a right-to-left select", "a base-select drop-down: a click on the picker icon opens the picker and does not clear"; reftests/clear-icon-select.html | testdriver + reftest | covered |
| CL-73 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | A file list is inside the box, after the button that opens the picker, one file to a line, and the box grows; the remove button is at the line’s inline-end edge. | file-list.html: "the box grows to fit the file list, one ::file-item for each file", "a click on a file's remove button removes that file" | automated + testdriver | covered |
| CL-74 | [#rendering-and-styling](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#rendering-and-styling) | The button is drawn centered in the slot. | reftests/clear-icon.html; reftests/clear-icon-select.html | reftest | covered |
| CL-75 | [#target-size](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#target-size) | For a finger, the target of the cross, and of each remove button, is at least the platform’s smallest target size. | manual/interaction-manual.html step 4; native demo | manual | partly: the size is the platform’s, and the spec gives no number |
| CL-76 | [#target-size](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#target-size) | The inline size of `::clear-icon` is the inline size of the slot. | styling.html: "the inline size of ::clear-icon widens the button", "the inline size of ::clear-icon is the inline size of the slot" | testdriver + automated | covered |
| CL-77 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | `::clear-icon` is the button of every element that has one, and author rules apply to it. | styling.html: "::clear-icon is a supported selector", "input::clear-icon:hover is a supported selector", "textarea::clear-icon is a supported selector", "select::clear-icon is a supported selector"; reftests/clear-icon.html | automated + reftest | covered |
| CL-78 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | It exists only while the button is shown. | reftests/clear-icon.html; reftests/clear-icon-select.html | reftest | covered |
| CL-79 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | It inherits from the element. | reftests/clear-icon-color.html | reftest | covered |
| CL-80 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | Default style: a cross in `GrayText`. | reftests/clear-icon-color.html (the color); manual/rendering-manual.html step 1 (the cross) | reftest + manual | covered |
| CL-81 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | Under the pointer the cross is `FieldText`, and the cursor is `default`. | styling.html: "::clear-icon:hover matches while the pointer is over the cross, and not over the text"; manual/rendering-manual.html step 1; native demo | testdriver + manual | partly: `:hover` is checked; the color and the cursor are by eye |
| CL-82 | [#the-clear-icon-pseudo-element](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-clear-icon-pseudo-element) | In forced colors mode it is drawn in `ButtonText`. | manual/rendering-manual.html step 7; native demo | manual | partly: WPT can’t turn forced colors on |
| CL-83 | [#the-file-list-pseudo-elements](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-file-list-pseudo-elements) | `::file-list` exists while there are selected files, and only on a control with a file list. | file-list.html: "input::file-list is a supported selector", "::file-list exists only on a file control with both multiple and clearable", "the box grows to fit the file list, one ::file-item for each file" | automated | covered |
| CL-84 | [#the-file-list-pseudo-elements](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-file-list-pseudo-elements) | `::file-item` is one row for each file, a child of `::file-list`; both are `display: block` by default. | file-list.html: "input::file-item is a supported selector", "the box grows to fit the file list, one ::file-item for each file"; manual/rendering-manual.html step 6 | automated + manual | covered |
| CL-85 | [#the-file-list-pseudo-elements](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#the-file-list-pseudo-elements) | `::file-item::clear-icon` selects the crosses in the rows. | file-list.html: "input::file-item::clear-icon is a supported selector", "input::file-item::clear-icon:hover is a supported selector", "::file-item::clear-icon styles the remove buttons, and not the clear button of the control" | automated + testdriver | covered |
| CL-86 | [#accessibility-mapping](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#accessibility-mapping) | While shown, the button is a named `button` in the accessibility tree, a child of the control, not focusable. | manual/assistive-technology-manual.html steps 1–2; native demo | manual | partly: it isn’t an element, so testdriver.js can’t read its role or name |
| CL-87 | [#accessibility-mapping](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#accessibility-mapping) | A file list is a `list` with a named `listitem` and `button` for each file; the active one is the active descendant. | manual/assistive-technology-manual.html steps 3–4; native demo | manual | partly: they aren’t elements |
| CL-88 | [#accessibility-mapping](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#accessibility-mapping) | The button does not add to the control’s accessible name or description. | accessibility.html: the 3 "…: the clear button does not add to the accessible name", "a control inside its label: the clear button does not add to the accessible name" | testdriver | covered (the name; the description is in manual/assistive-technology-manual.html step 1) |
| CL-89 | [#accessibility-mapping](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#accessibility-mapping) | No separate announcement is made. | manual/assistive-technology-manual.html step 2 | manual | partly: what a screen reader says has no API |
| CL-90 | [#more-examples](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#more-examples) | The examples do what the spec says. | examples.html: "the first example: every control of the form can be emptied", "the beforeinput example: a page asks before a long draft is thrown away", "the select example", "the example that keeps the cover photo", "the IDL example", "the filter bar example: one input listener hears every clear" | testdriver | covered |
| CL-91 | [#security-privacy](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#security-privacy) | The events fire only for a clear the user made: a click or a key press that script dispatches clears nothing. | events.html: "a click or a key press that script dispatches does not clear"; clear.html: "click() on the control does not clear it" | testdriver | covered |
| CL-92 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing) | The click fires `click` at the element, and the clear comes after its listeners: canceling it, also on an ancestor, stops the clear, with no `beforeinput`. | events.html: the 5 "…: canceling the click on the clear button stops the clear", "canceling the click in a listener on an ancestor stops the clear" | testdriver | covered, but for a drop-down select, whose button has no standard place |
| CL-93 | [#clearing](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#clearing), [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | Canceling `keydown` stops what the key does: Delete and Backspace clear nothing and remove no file, and the arrow keys don’t move the active file. | events.html: the 4 "…: canceling keydown keeps Delete and Backspace from clearing"; files.html: "canceling keydown keeps the active file, and keeps the arrow keys from moving" | testdriver | covered |
| CL-94 | [#files](https://arronei.github.io/HTML-Additions/clearable-attribute/spec/#files) | A click on a remove button fires `click` at the element, and canceling it keeps the file. | file-list.html: "canceling the click on a file's remove button keeps the file" | testdriver | covered |

## Changes to existing subtests (approved by the owner 2026-12-23)

No subtest was renamed and no assertion was removed, except in the manual page's step 3 (last row). Every other change only
adds: a subtest that said "nothing happens" also passed in a browser with no clear button, so it now shows, in the same
subtest, that the button works.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| clear.html "a click on the text does not clear", "without the attribute a text control has no clear button", "an empty control shows no clear button", "click() on the control does not clear it" | Passed in stock Chromium. | The same assertions, then the control is cleared with its button (after getting the attribute, or a value, where it had none). | Vacuous on stock. |
| "…: canceling beforeinput stops the clear" in clear.html, file.html, select.html, textarea.html | Passed in stock Chromium: no clear ever started. | Also asserts that `beforeinput` fired once. | Vacuous on stock. |
| file.html "a file control without the attribute, or disabled, keeps its files" | Passed in stock Chromium. | Then both controls get the attribute, or are enabled, and are cleared. | Vacuous on stock. |
| files.html "without clearable there is no file list, and no file is removed" | Passed in stock Chromium. | Then the control gets `clearable`, and the same keys remove a file. | Vacuous on stock. |
| select.html "a select showing its empty option has nothing to clear", "a drop-down select with no empty option has no clear button" | Passed in stock Chromium. | Then another option is selected, or an empty option added, and Delete clears. | Vacuous on stock. |
| select.html "a select without the attribute, or disabled, is not cleared" | Passed in stock Chromium, and never pressed a key on the disabled select. | Presses Delete after trying to focus the disabled select, then clears both once they have the attribute and are enabled. | Vacuous on stock, and for the disabled select in any browser. |
| textarea.html "only the button, at the top of the slot, clears", "a textarea without the attribute, read-only, or disabled has no clear button" | Passed in stock Chromium. | Then each textarea is cleared with its button. | Vacuous on stock. |
| types.html "type=range: the attribute does nothing", "type=checkbox: the attribute does nothing" | Passed in stock Chromium. | A text control with the attribute is added to the page and cleared. | Vacuous on stock. |
| types.html "the box is the same size with and without the button shown", "the slot is inside the content box, so a clearable control is no wider" | Passed in stock Chromium. | The control is also cleared with its button. | Vacuous on stock. |
| manual/add-files-manual.html "picking files again adds them to the file list, without duplicates" (**corrected**) | Step 3, picking a file already in the list, waited for a `change` or `cancel` event. | The tester opens the picker again, which enables the button "I picked it again", then presses that button, and the page asserts that no `beforeinput`, `input`, or `change` fired. The page fails at once in a browser without the feature. | Wrong per the spec: "unless no file was added, in which case it fires nothing" (#adding-files). A correct browser fires nothing, so the test never ended. |

## Polyfill results

52 expected failures. **Limit of script**: no script can do it, short of fetching and parsing the page's style sheets as text,
since the browser drops rules with selectors it doesn't know. **Polyfill gap**: a script could, and this one doesn't.
**Polyfill bug**: the polyfill does something wrong. The numbers are the differences in the
[polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Label | Subtests | Why |
| --- | --- | --- |
| limit of script (18) | events.html "the events of a clear are trusted" | Script can't fire a trusted event (6). |
| | styling.html, all 8; file-list.html, the 4 "… is a supported selector", "::file-list exists only on a file control with both multiple and clearable", "::file-item::clear-icon styles the remove buttons, and not the clear button of the control"; reftests/clear-icon.html, clear-icon-color.html, clear-icon-select.html | Script can't add a pseudo-element (2). |
| polyfill gap (27) | types.html "the slot is inside the content box, so a clearable control is no wider"; slot.html "a clearable text control that shows its button is no wider than a plain one", "the text of a textarea is laid out before a slot of 1em, which stays when the button is not shown"; pointer.html "the slot is inside the content box, before the padding and the border"; reftests/slot.html | The slot is extra padding, which an author's padding replaces (1). |
| | file-list.html, the other 7 | The list is an element after the control, not in its box (9), and the test's padding replaces the slot (1). |
| | types.html, the 4 "…: a partial entry is not empty, and is cleared" | `validity.badInput` shows a partial entry, and the polyfill doesn't look (4). |
| | keyboard.html, the 2 undo subtests | An editing command, not a set value, would keep the history (5). |
| | select.html, the 3 "a base-select drop-down: …" and "clicking the clear button of a list box deselects every option"; events.html "a list box: canceling the click on the clear button stops the clear" | No cross on a list box, and the test's padding replaces a base-select's slot (8). |
| | types.html "an unknown type is the Text state, so it has a clear button"; events.html "in a shadow tree, beforeinput and input reach the host, and change does not" | Unknown types and shadow trees are skipped (12). |
| | pointer.html "in a vertical text field the clear button is at the bottom"; files.html "in a vertical writing mode the arrow keys follow the block axis" | Only horizontal text is handled (13). |
| polyfill bug (7) | idl.html, the 3 "…: clearable is a Web IDL attribute" | The accessors don't throw for another kind of element (14). |
| | file.html "a readonly attribute, which does not apply to a file control, does not hide the button" | `readOnly` is read on file controls too (14). |
| | pointer.html "a press on the text that is released on the clear button does not clear" | Only the place of the release is checked (14). |
| | events.html "a click or a key press that script dispatches does not clear" | `isTrusted` isn't checked on a click with a position, or on a key (14). |
| | events.html "clearing typed text fires change once, and leaving the control fires no other" | The browser's own `change` on blur isn't stopped (14). |

One more polyfill bug doesn't show in these results, because the local runner hides scrollbars. Where a scrollbar
takes up space, a click on the cross of a textarea that scrolls does nothing: the polyfill looks for it under the
scrollbar (14).

There slot.html "the slot of a textarea that scrolls is before the scrollbar" and examples.html "the beforeinput
example: a page asks before a long draft is thrown away" fail too. The reference model below, with its slot before the
scrollbar, passes the first.

## Mutation check

29 wrong implementations, each a copy changed in one plausible way and run in a scratch folder. Every one fails at least one
subtest that its original passes. Those marked † change the reference model described below, because the polyfill doesn't get that far.

| Wrong implementation | Caught by |
| --- | --- |
| `required` hides the button, as Chromium does on a date field | clear.html, the 5 "required" subtests, and others |
| The press clears, not the click | pointer.html "a press on the clear button that is released on the text does not clear" |
| No second check after `beforeinput` | events.html, the listener subtests |
| Input type `deleteContentBackward` | 71 subtests |
| `change` before `input` | 50 subtests |
| The control is focused after the events | events.html "the control has focus by the time input fires" |
| No `dataTransfer` on a file control's `beforeinput` | events.html, files.html, examples.html |
| The dirty value flag is not set | clear.html and textarea.html, the dirty value flag subtests |
| The press on the button moves the text cursor | pointer.html "a click on the clear button does not move the text cursor" |
| Delete clears a text control too | keyboard.html "the arrow keys, Delete, and Backspace edit a text control as before" |
| A search field keeps its own button beside the new one | pointer.html "type=search: there is exactly one clear button, …" |
| The button is on the right in right-to-left text | clear.html, pointer.html |
| A click anywhere in a textarea's slot clears | textarea.html "only the button, at the top of the slot, clears" |
| The attribute applies to every type † | types.html, the "no clear button" subtests |
| The slot is in the padding, not the content box † | pointer.html "the slot is inside the content box, before the padding and the border" |
| A partial entry counts as empty † | types.html, the 4 partial entry subtests |
| `readonly` hides a file control's button † | file.html "a readonly attribute, …" |
| **A select's cross is after the arrow, the placement the spec replaced** † | select.html, the 3 base-select subtests |
| A cleared drop-down has nothing selected | select.html, examples.html |
| Any option with an empty value counts as the empty option | select.html "with two options that have an empty value, …" |
| A disabled empty option is skipped | select.html "the empty option may be disabled, …" |
| The first option is the empty option | select.html "a drop-down select with no empty option has no clear button" |
| A list box goes back to its option with an empty value | select.html "a list box deselects an option with an empty value, …" |
| Every option is marked dirty † | select.html "clearing leaves the dirtiness of the other options alone" |
| Delete ignores the active file | 12 subtests |
| The down arrow wraps to the first file | files.html "the down arrow does not go past the last file" |
| No file is active after a removal | files.html "after a file is removed the next one is active" |
| A removal goes by position, not by file | files.html "a beforeinput listener that replaces the files stops the removal" |
| The clear button of a file list removes only the row beside it † | file.html "every file of a multiple control is removed" |

## What was run against what

- **The polyfill** passes 186 of the 238.
- **A reference model**, a scratch copy of the polyfill with its gaps and bugs closed where the tests need it, passes 26 more: the
  partial entries, shadow trees, vertical text, the file list's remove buttons, the list box, and all 3 base-select clicks.
- **Three reftests** (slot, clear-icon, clear-icon-color) match their references, for their `input` rows, when Chromium's own search
  field button stands in for `::clear-icon`.
- **Stand-ins made by the reviewer** (2026-12-23), for what the two above can't reach.

  Custom elements whose shadow parts play the pseudo-elements, with only the tags and selectors in the tests
  rewritten, pass all 8 styling.html subtests, all 12 of file-list.html, slot.html "the text of a textarea is laid out
  before a slot of 1em, …", and the reftests slot, clear-icon, and clear-icon-color with their `textarea` rows.

  A `select::after` box, which Chromium lays out just before `::picker-icon`, matches the reference of
  reftests/clear-icon-select.html once it is centered in the slot, as the spec says; without that it sits at the top,
  and the reftest fails. A polyfill that clears through an editing command passes the 2 undo subtests.

  The reference model with two more fixes passes "a click or a key press that script dispatches does not clear" and
  "clearing typed text fires change once, …".
- **Never seen to pass anywhere**: events.html "the events of a clear are trusted". The styling.html and file-list.html subtests, and
  the reftests of `::clear-icon`, passed only with other names in place of the spec's pseudo-elements. If a patch fails one of these,
  suspect the test as well as the patch.

## Ambiguities

The spec wasn't changed. These are for its owner.

1. **Does a drop-down select keep its slot when there is no cross?** #rendering-and-styling says of every control that
   "the slot is there whether or not the button is shown", and then of a drop-down that "It is there only while an
   option other than the empty option is selected". "It" can be the slot or the cross.

   An open issue in the spec before ff33ef8 asked "should the slot be kept when there is no cross", so the sentence
   was written about the slot; the move before the arrow removed the issue and kept the sentence. No test takes a
   side: slot.html gives the select a width, and doesn't test one with an auto width.
2. **How wide is the slot when `::clear-icon` doesn't exist?** The pseudo-element "exists only while the button is shown", and the
   slot is as wide as its used inline size, also while it isn't shown. The same goes for `display: none`: is the slot gone, and does
   Delete still clear a file control? Not tested.
3. **What else a clear commits.** HTML's select update notifications also set the user validity and update
   `selectedcontent`, and a committed change of an `input` sets its user validity (`:user-invalid`).

   The clear's events "stand in for" the notifications, but its steps do neither.

   Not tested. events.html does take the clear's own `change` as the commit, so no second `change` may fire when the
   control loses focus: HTML fires that one only for a change made "without committing" it.
4. **"Fires nothing" and `cancel`.** For a pick that adds no file, HTML lets a browser fire `cancel`. Does "nothing" rule it out? The
   manual page doesn't check for `cancel`.
5. **The active file after a click.** If the user clicks the remove button of one file while another is active, which is active then?
   Only a removal by key is described. Not tested.
6. **"Remove a file" doesn't check again.** After `beforeinput`, a clear stops if the button is no longer shown; a removal stops only if
   the file is gone, so a listener that disables the control stops one and not the other. Meant? Not tested.
7. **The cross of a tall control.** The slot is as tall as the content box, and the button is centered in it. Is a click in the slot above
   the cross a click on the button? And with a file list, the control's own cross lands beside the middle file, next to that file's
   cross. The tests click the center.
8. **Keys held with Delete.** Does holding Ctrl, Alt, or Shift keep Delete from clearing? Not tested. (Canceling the click or the
   `keydown` was open here too. The spec now says that it stops the clear: CL-92 to CL-94.)
9. **Autofilled and password controls.** The button may be left out where a password manager draws an icon. The type=password subtests
   assume that no such icon is there.
10. **Which options become dirty.** Step 5 says "Set the dirtiness of every option whose selectedness changed to true". It can mean "set
    to true the dirtiness of every option whose selectedness changed", which select.html tests, or only of the options that became
    selected, which is what HTML does when the user picks an option of a drop-down.
