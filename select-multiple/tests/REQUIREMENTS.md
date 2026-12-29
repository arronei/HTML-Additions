# Select Multiple: requirements and tests

Every testable requirement in [Select Multiple](https://arronei.github.io/HTML-Additions/select-multiple/spec/), section by section, with the subtests that check it:
the algorithm steps, the IDL, rendering, the accessibility section, and what follows from HTML. Sections that aren't normative have no rows.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse and keyboard input)
- **reftest**
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 63 requirements.

- **54 covered**
- **6 partly**
- **0 gaps**
- **3 untestable**

There are 95 subtests: 86 in nine testharness.js files, and 9 reftests. Before this review there were 37. None passes in a browser without the feature, so
[baseline-passes.json](baseline-passes.json) is empty.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SM-1 | [#the-multipletemplate-attribute](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-multipletemplate-attribute) | The attribute has an effect only while the select has a `multiple` attribute. | template.html: "the attribute has no effect on a select without multiple", "a select that gets the multiple attribute later" | automated | covered |
| SM-2 | [#the-multipletemplate-attribute](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-multipletemplate-attribute) | The value is the ID of a template in the same tree; the first template with the ID is used, past other elements. | idl.html: "the getter returns the template with the ID", "the template has to be in the same tree", "two templates and another element have the same ID"; template.html: "a select in a shadow tree" | automated | covered |
| SM-3 | [#the-multipletemplate-attribute](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-multipletemplate-attribute) | The multiple template is null while the template is on the stack of open elements of a parser. | parsing.html: "a template that is still being parsed" | automated | covered |
| SM-4 | [#the-multipletemplate-attribute](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-multipletemplate-attribute) | The authoring rules: the value, and one `<slot>` with no attributes. | — | — | untestable: advice to authors |
| SM-5 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | Every option gets a clone, and each clone a copy of the template, inside it. The clone stays a child of the selectedcontent and keeps its attributes. | template.html: "each item is a copy of the template, with the option's contents in place of the slot", "the copy goes inside the clone", "the items follow the options" | automated | covered |
| SM-6 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | Only the selected items are shown. | template.html: "only the selected items are shown" | automated | covered |
| SM-7 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The clones without a template are unchanged, as is the option. | template.html: "each item is a copy of the template, with the option's contents in place of the slot" | automated | covered |
| SM-8 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The copy leaves out scripts, SVG scripts, and embedded content. | template.html: "elements that are left out of a selectedcontent are left out of the copy", "an SVG script is left out of the copy" | automated | covered |
| SM-9 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | A `label` attribute that isn't empty is the contents, and otherwise the children are. | template.html: "an option with only a label", "an option with a label attribute and children" | automated | covered |
| SM-10 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The `label` attribute is removed from the clone, and not from the option. | template.html: "an option with a label attribute and children" | automated | covered |
| SM-11 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The contents replace the first slot in tree order, whatever its attributes and fallback content. Other slots stay. Without one, the contents aren't shown. | template.html: "a template with two slots, or with none", "the copy goes inside the clone" | automated | covered |
| SM-12 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The template is used, and stays as it is: selects can share one. | template.html: "selects can share a template, and a select can use more than one" | automated | covered |
| SM-13 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | The steps run whenever HTML clones the options, and in the same step. | template.html: "an option that is added later", "the items follow the options", "the template is filled in the same step as the options are cloned" | automated | covered |
| SM-14 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | Selecting and deselecting doesn't fill the template again. | template.html: "selecting and deselecting does not fill the template again" | automated | covered |
| SM-15 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | When the multiple template changes, an update is queued: by the attribute, the ID, or adding, removing, or parsing a template. | template.html: "changing the attribute", "the template is added, removed, or gets another ID", "another template with the ID is added in front"; parsing.html: "the template is parsed after the select", "the template is parsed before the select", "a template that is still being parsed" | automated | covered |
| SM-16 | [#filling](https://arronei.github.io/HTML-Additions/select-multiple/spec/#filling) | A change inside the template shows the next time the options are cloned. | template.html: "changing the template" | automated | covered |
| SM-17 | [#idl](https://arronei.github.io/HTML-Additions/select-multiple/spec/#idl) | `multipleTemplateElement` is a read-write attribute of `HTMLSelectedContentElement` that takes a template or null. | idl.html: "multipleTemplateElement is an accessor on HTMLSelectedContentElement", "the setter throws for an element that is not a template", "a selectedcontent that is not in a select" | automated | covered |
| SM-18 | [#idl](https://arronei.github.io/HTML-Additions/select-multiple/spec/#idl) | It reflects the content attribute, as HTML defines it for elements. | idl.html: "the getter returns the template with the ID", "the setter connects a template that has no ID", "setting null disconnects the template", "setting one template with no ID after another", "a template that script set, outside the document and in it", "script can connect a template from a tree around the select" | automated | covered |
| SM-19 | [#idl](https://arronei.github.io/HTML-Additions/select-multiple/spec/#idl) | `[CEReactions]`. | idl.html: "the setter runs custom element reactions" | automated | covered (optional: it needs customized built-in elements) |
| SM-20 | [#selected-list](https://arronei.github.io/HTML-Additions/select-multiple/spec/#selected-list) | A selectedcontent in the picker works as a child of the select and in a `<div>`, before or after the options, and is rendered in the picker. | template.html: "selects can share a template, and a select can use more than one"; picker.html: "a list after the options" | automated, testdriver | covered |
| SM-21 | [#selected-list](https://arronei.github.io/HTML-Additions/select-multiple/spec/#selected-list) | The content model. | — | — | untestable: a rule for authors and validators |
| SM-22 | [#selected-list](https://arronei.github.io/HTML-Additions/select-multiple/spec/#selected-list) | Tab goes through the buttons and the options in their order. The arrow keys move among the options only. | picker.html: "Tab goes through the buttons, and the arrow keys through the options", "a list after the options" | testdriver | covered |
| SM-23 | [#selected-list](https://arronei.github.io/HTML-Additions/select-multiple/spec/#selected-list) | Opening the picker focuses the first selected option that isn't disabled, or else the first that isn't disabled, and not a button. | picker.html: "opening the picker with a click focuses an option", "opening the picker with Space focuses an option", "opening the picker when no enabled option is selected", "opening the picker again, and with showPicker()" | testdriver | covered |
| SM-24 | [#selected-list](https://arronei.github.io/HTML-Additions/select-multiple/spec/#selected-list) | An `autofocus` attribute in the picker is respected. | picker.html: "an autofocus attribute in the picker wins", "an autofocus attribute on the buttons", "an autofocus attribute on a disabled option" | testdriver | covered |
| SM-25 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | `deselect` is a keyword of `command`, in any case. | deselect.html: "the keyword matches in any case", "button.command returns the keyword" | automated | covered |
| SM-26 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | A button without `commandfor` acts on the option of the item it is in, and one in no item does nothing. | deselect.html: "a click on the button deselects its item", "a button acts only on the item it is in", "a click on the button's content, and Space" | automated, testdriver | covered |
| SM-27 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | The command is valid only for the button's item option. With another target, or none, there is no event. | deselect.html: "a target is valid only if it is the option of the button's item" | automated | covered |
| SM-28 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | A deselect button is disabled while its option is, by itself or its optgroup, or while the select is. | disabled.html: "the button of a disabled option is disabled", "the button follows the option when that is disabled later", "the buttons in a disabled select are disabled", "a button with a disabled attribute of its own"; deselect.html: "a disabled option stays selected" | automated | covered |
| SM-29 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | It is a trusted, cancelable `command` event, fired at the option and not at the clone. Canceling it keeps the item. | deselect.html: "the command event can be canceled", "the command event is like that of any command", "the command event is trusted" | automated, testdriver | covered |
| SM-30 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | Derived from HTML: canceling the click stops the command, and stopping its propagation doesn't. | deselect.html: "canceling the click stops the command", "stopping propagation of the click does not stop the command" | automated | covered |
| SM-31 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | Derived from HTML: in a form, a button without a `type` attribute runs no command, and doesn't submit. | forms.html: "a button with no type attribute in a form", "the form data, and a reset" | automated | covered |
| SM-32 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | Nothing happens if, after the event, the option isn't in the select, isn't selected, or is disabled, or the select is disabled or lost its `multiple` attribute. | deselect.html: "a command listener deselects or removes the option", "a command listener removes the multiple attribute"; disabled.html: "a command listener disables the option or the select" | automated | covered |
| SM-33 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | The option is deselected, and dirty. | deselect.html: "a click on the button deselects its item", "deselecting makes the option dirty"; forms.html: "the form data, and a reset" | automated, testdriver | covered |
| SM-34 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | If the focus was in the item, it goes to the first enabled deselect button of the next item that has one, or else of the closest one before, or else to the option. | deselect.html: "the focus moves to another item", "after the last item, the focus goes to the one before it", "the focus goes to the first deselect button of the next item", "pressing Enter removes one item after another"; disabled.html: "the focus skips the button of a disabled option" | testdriver | covered |
| SM-35 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | An item whose option isn't selected any more is passed over, also before its clone is updated. | deselect.html: "the focus skips an item that was deselected in the same task" | automated | covered |
| SM-36 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | If the focus wasn't in the item, it stays. | deselect.html: "the focus stays where it is if it was not in the item" | automated | covered |
| SM-37 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | `input` and `change` fire at the select, trusted, in a task of their own, and the select's user validity is set. | deselect.html: "input and then change fire at the select", "input and change are trusted", "input and change fire in a task of their own"; forms.html: "removing the last item of a required select" | automated, testdriver | covered |
| SM-38 | [#the-deselect-command](https://arronei.github.io/HTML-Additions/select-multiple/spec/#the-deselect-command) | Every selectedcontent is brought up to date, and the picker stays open. | deselect.html: "a click on the button deselects its item", "pressing Enter removes one item after another" | testdriver | covered |
| SM-39 | [#two-lists](https://arronei.github.io/HTML-Additions/select-multiple/spec/#two-lists) | A deselect button in the select's own button is inert. | deselect.html: "a deselect button in the select's button is inert" | testdriver | covered |
| SM-40 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | If every item fits, there is no count. | reftests/overflow-count.html | reftest | covered |
| SM-41 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | Otherwise as many whole items as fit are shown, then the count. If none fits, only the count. | reftests/overflow-count.html; reftests/overflow-count-items.html; reftests/overflow-count-direction.html | reftest | covered |
| SM-42 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | The count is a box after the items, in every direction and writing mode. | reftests/overflow-count-direction.html | reftest | covered |
| SM-43 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | `counter(overflow)` is the number of overflow items, and a page can write its own `content`. | reftests/overflow-count-content.html | reftest | covered |
| SM-44 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | An item fits by its margin box, and items packed at the end can go past the start. | reftests/overflow-count-margins.html | reftest | covered |
| SM-45 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | An item that generates no box isn't counted. | reftests/overflow-count-items.html | reftest | covered |
| SM-46 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | On the first line only the inline axis counts. Items that wrap fit. | reftests/overflow-count-where.html; reftests/overflow-count-items.html | reftest | covered |
| SM-47 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | Items that wrap in a select that is too low are counted from the first line that doesn't fit. | reftests/overflow-count-lines.html | reftest | covered |
| SM-48 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | A selectedcontent in the picker or outside a select has no count. | reftests/overflow-count-where.html; overflow.html: "a list in the picker that is too narrow hides no items" | reftest, automated | covered |
| SM-49 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | One in a single select, or in a select without base appearance, has none. | — | — | untestable: it has no items to count, or isn't rendered |
| SM-50 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | `content: none` turns it off, and `normal` computes to `none`. | reftests/overflow-count-none.html; overflow.html: "the computed style of ::overflow-count" | reftest, automated | covered |
| SM-51 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | A page can style it. | reftests/overflow-count-content.html; overflow.html: "the computed style of ::overflow-count" | reftest, automated | covered |
| SM-52 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | Overflow items keep their computed styles, and aren't hit by the pointer. | overflow.html: "overflow items keep their computed styles, and are not hit" | automated | covered |
| SM-53 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | The count follows the size of the select and the selection. | reftests/overflow-count-dynamic.html; manual/appearance-manual.html | reftest, manual | covered |
| SM-54 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | It follows fonts that load later. | manual/appearance-manual.html | manual | partly: needs a person |
| SM-55 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | The size of the selectedcontent is worked out as if all items were shown and there were no count. | reftests/overflow-count.html | reftest | partly: only in selects with a set width |
| SM-56 | [#overflow-count](https://arronei.github.io/HTML-Additions/select-multiple/spec/#overflow-count) | A click on the count opens the picker, and does nothing else. | overflow.html: "a click on the count opens the picker" | testdriver | covered |
| SM-57 | [#rendering](https://arronei.github.io/HTML-Additions/select-multiple/spec/#rendering) | An option in a selectedcontent renders its children, and not only its text. | deselect.html: "the select's button shows the copies of a template too" | automated | covered |
| SM-58 | [#rendering](https://arronei.github.io/HTML-Additions/select-multiple/spec/#rendering) | The items in the button are in a row, and the list in the picker wraps. | rendering.html: "the items in the button are in a row", "the list in the picker wraps" | automated | covered |
| SM-59 | [#rendering](https://arronei.github.io/HTML-Additions/select-multiple/spec/#rendering) | The count is a plus sign and the number. | rendering.html: "the default content of ::overflow-count"; reftests/overflow-count.html | automated, reftest | covered |
| SM-60 | [#accessibility](https://arronei.github.io/HTML-Additions/select-multiple/spec/#accessibility) | The select's value names every selected option, and the count isn't exposed. | manual/assistive-technology-manual.html | manual | partly: needs a person |
| SM-61 | [#accessibility](https://arronei.github.io/HTML-Additions/select-multiple/spec/#accessibility) | A deselect button is described by its option's text, unless the author gives a description. | manual/assistive-technology-manual.html | manual | partly: needs a person |
| SM-62 | [#accessibility](https://arronei.github.io/HTML-Additions/select-multiple/spec/#accessibility) | The list is a list and its items are list items. | manual/assistive-technology-manual.html | manual | partly: the roles are an open issue |
| SM-63 | [#accessibility](https://arronei.github.io/HTML-Additions/select-multiple/spec/#accessibility) | Removing an item is announced. | manual/assistive-technology-manual.html | manual | partly: needs a person |

## Changes to existing subtests (needs owner approval)

None. The 37 subtests from before the review are as they were.

## How the tests were checked

The polyfill can't add a pseudo-element, so a model of the spec was used: the polyfill, with `::overflow-count`
rewritten in the page's style sheets. In Chrome Canary 162 with experimental web platform features, it passes every
subtest except seven that no script can pass there (see [the polyfill's
page](../polyfill/#where-the-polyfill-differs-from-the-spec)).

Then 33 mistakes that an implementer could make were put into it, one at a time, such as filling the template before
it is parsed, moving the focus to a disabled button, or counting hidden items. The tests catch 30.

An independent reviewer tried 12 more and found four that got past the tests, which now catch them.

The other three of the first 33 make no difference in Canary: the clones there are updated at once, the options of a
disabled select match `:disabled`, and a select without `multiple` has no cloned options to fill.

## Settled in the review

1. **A `label` attribute.** The clone kept it, and the browser showed the label in place of the whole copy, so the × was missing. The label is now the contents, and the attribute is removed from the clone.
2. **A template after the select**, as in the spec's own example, could be used half parsed. It is now used once its end tag is parsed.
3. **The focus when the picker opens** (decided 2026-12-24): it goes to an option, as in selects today, and not to the first ×.
4. **A disabled option** (decided 2026-12-24): its × is disabled too, and the focus skips it.
5. **What fits** is now defined, by the margin box and at both ends of the line. A chip that is taller than the select isn't counted for that.
6. **The clones** render their markup in the select's button, and not only its text as in Chrome Canary 162.

## Still open

The spec's [open issues](https://arronei.github.io/HTML-Additions/select-multiple/spec/#open-issues): the roles in the picker, an empty list, options that move as the list grows, single selects, and the order of the items.
