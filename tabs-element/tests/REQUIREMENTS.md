# Tabs element: requirements and tests

Every testable requirement in the [Tabs Element spec](https://arronei.github.io/HTML-Additions/tabs-element/spec/), section by section, with the
subtests that check it: the "must" statements, and what the spec states as plain facts in its definitions, algorithms, tables, style sheet, IDL,
and accessibility mapping. The alternate proposals describe other designs and aren't rows.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js keyboard, pointer, or accessibility)
- **reftest** (a page in [reftests/](reftests/) compared with a reference)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 104 requirements.

- **89 covered**
- **0 covered by a proxy**
- **11 partly** (the reason is in the row; 3 are manual only, 6 have a part that is manual, and 2 have a part that the
  spec leaves open)
- **0 gaps**
- **4 untestable** (requirements on authors, edits to other documents, and a statement about the spec's own style
  sheet)

The tests had 62 subtests in 7 files. Now there are 224 subtests in 14 files (222 in 12 testharness.js files and 2 reftests) and three manual tests with 14
steps. **None passes without the feature**, before or now, so [baseline-passes.json](baseline-passes.json) is empty.

Subtest names are quoted exactly; "…" shortens a long one.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TE-1 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | `<tabs>` is a set of tabs, of which one shows at a time. | rendering.html: "only the open tab's content shows, and every label shows"; examples.html: "the first example" | testdriver | covered |
| TE-2 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Its tab children are its child `tab` elements, in tree order. | selection.html: "only tab elements that are children of the tabs element are its tabs"; idl.html: "tabs is a live collection of the tab children" | automated | covered |
| TE-3 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Other children, such as `script`, aren't tabs and aren't rendered as part of the widget. | rendering.html: "script-supporting elements between tabs are not part of the strip" | automated | partly: where any other child would be rendered isn't said (ambiguity 9) |
| TE-4 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | `orientation` is enumerated: `horizontal`, `vertical`, in any case; a missing or invalid value is Horizontal. | idl.html: "orientation reflects its content attribute, limited to known values", "invalid values of orientation and activation read as the defaults"; rendering.html: "the layout follows the orientation attribute as it changes" | automated | covered |
| TE-5 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Horizontal: the strip runs along the inline axis above the panel, and Left and Right move. | rendering.html: "horizontal tabs show the labels in a row above the open panel", "the tab strip in a vertical writing mode"; keyboard.html: "each arrow key works in one orientation only" | testdriver | covered |
| TE-6 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Vertical: the strip runs along the block axis at the panel's inline start, and Up and Down move. | rendering.html: "vertical tabs show the labels in a column beside the open panel", "the tab strip in right-to-left tabs"; keyboard.html: "the up and down arrow keys move between vertical tabs" | testdriver | covered |
| TE-7 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | `activation` is enumerated: `auto`, `manual`, in any case; a missing or invalid value is Automatic. | idl.html: "activation reflects its content attribute, limited to known values", "invalid values of orientation and activation read as the defaults"; keyboard.html: "the activation attribute is ASCII case-insensitive, and an invalid value means automatic" | testdriver | covered |
| TE-8 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Automatic: the arrow keys, Home, and End move focus and open the tab. | keyboard.html: "the left and right arrow keys move to the previous and next tab, and open it", "an arrow key moves focus, then fires the events of the switch" | testdriver | covered |
| TE-9 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | Manual: those keys only move focus; Enter or Space opens the focused tab. | keyboard.html: "with activation="manual", the arrow keys, Home and End move focus and do not open a tab", "with activation="manual", Enter and Space open the focused tab"; examples.html: "the manual activation example" | testdriver | covered |
| TE-10 | [#the-tabs-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-element) | A click opens a tab in both states. | keyboard.html: "with activation="manual", a click still opens a tab" | testdriver | covered |
| TE-11 | [#the-selected-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-selected-tab) | The selected tab is the first tab child with `open`, else the first without `disabled`, else the first; with no tab children there is none. | selection.html: "the open tab is the one marked open, or else the first that isn't disabled, or else the first"; idl.html: "with no tabs, nothing is selected" | automated | covered |
| TE-12 | [#the-selected-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-selected-tab) | A tab's open state is true only when it is its parent `tabs` element's selected tab. | idl.html: "open reads the open state, and setting it opens the tab or removes the attribute", "a tab outside a tabs element is never open" | automated | covered |
| TE-13 | [#the-selected-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-selected-tab) | It is worked out from the markup each time; the browser adds no attribute for the default. | selection.html: "with no tab marked open, the open tab follows every change in the order and in disabled"; rendering.html: "rendering changes nothing in the DOM" | automated | covered |
| TE-14 | [#the-selected-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-selected-tab) | Update the selected tab: nothing if it is the same; else a `toggle` at the old tab (open to closed), then at the new one (closed to open). | events.html: "toggle fires at the tab that closes first, then at the one that opens", "inserting and removing tabs fires toggle only where the open tab changes", and the 4 subtests "… queues the toggle events at once" (removing the open tab, disabling it, marking another tab open, moving another tab to the front) | automated | covered |
| TE-15 | [#the-selected-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-selected-tab) | It runs when a tab is inserted, removed, or reordered, and when `open` or `disabled` changes. A removed open tab gets a `toggle` to "closed". | events.html: "removing the open tab fires toggle at it and at the tab that opens instead", "changing disabled fires toggle when it changes the open tab, and never change or beforetoggle", "moving the open tab to another tabs element"; selection.html: "the open tab is worked out again when tabs are removed, disabled, or moved", "removing and inserting the open tab", "moving a tab to the front with moveBefore() opens it when none is marked open" | automated | covered |
| TE-16 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | Select a tab: does nothing outside a `tabs` element; sets `open` to the empty string if it is missing. | idl.html: "setting open outside a tabs element and in one"; selection.html: "selecting the tab that is open by default marks it open" | automated | covered |
| TE-17 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | Select a tab for the user: does nothing for a disabled tab or the open one. | events.html: "clicking the open tab or a disabled tab does nothing", "choosing the open tab or a disabled tab fires no beforetoggle"; keyboard.html: "Enter and Space open the focused tab in the Automatic state, and do nothing when it is open" | testdriver | covered |
| TE-18 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | `beforetoggle` fires at the selected tab (open to closed), then at the chosen one (closed to open); both are cancelable, and canceling either stops the switch, the second event included. | events.html: "choosing a tab fires beforetoggle at the open tab, then at the chosen tab, then change", "canceling beforetoggle at the tab about to close keeps it open", "canceling beforetoggle at the tab about to open keeps the open tab"; examples.html: "the beforetoggle example" | testdriver | covered |
| TE-19 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | After the listeners, it stops if the tab has moved, is disabled, or is open. | events.html: "a tab disabled by a beforetoggle listener does not open", and the 7 subtests "a beforetoggle listener that …" (opens the chosen tab from the first or the second event, disables it, removes it, moves it, removes the open tab, opens a third tab) | automated | covered |
| TE-20 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | Then it selects the tab and fires `change` at the `tabs` element, which bubbles. | events.html: "beforetoggle fires before the switch, and change after it", "a click marks the chosen tab open, and only that one", "the events of nested tabs" | testdriver | covered |
| TE-21 | [#selecting-a-tab](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selecting-a-tab) | Script, find-in-page, and fragment links fire no `beforetoggle` and no `change`, and can't be refused. | events.html: "switching tabs from script fires toggle at both tabs a task later, and no change event", "script changes fire no beforetoggle and can't be canceled"; revealing.html: "a link fires toggle, and no beforetoggle or change"; manual/find-in-page-manual.html step 4 | testdriver, manual | covered |
| TE-22 | [#the-tabs-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-idl) | `HTMLTabsElement` inherits from `HTMLElement`, is exposed on Window, and has the constructor and the attributes in the IDL. | idl.html: "tabs and tab elements have their own interfaces", "the interfaces inherit from HTMLElement and have the attributes the IDL says" | automated | covered |
| TE-23 | [#the-tabs-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-idl) | [HTMLConstructor] and [CEReactions]. | idl.html: "the elements can be customized built-in elements, whose reactions run before a setter returns" | automated | covered |
| TE-24 | [#the-tabs-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-idl) | `tabs` is one live `HTMLCollection` of the child `tab` elements ([SameObject]). | idl.html: "tabs is a live collection of the tab children", "tabs is an HTMLCollection of the HTML tab children" | automated | covered |
| TE-25 | [#the-tabs-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-idl) | `selectedTab` and `selectedIndex` return the selected tab and its index, or null and -1. | idl.html: "with no tabs, nothing is selected", "selectedIndex reads and sets the open tab, and ignores indexes out of range" | automated | covered |
| TE-26 | [#the-tabs-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tabs-idl) | Setting `selectedIndex`, a long, selects that tab, a disabled one too; an index with no tab does nothing. | idl.html: "script can open a disabled tab", "selectedIndex converts its value to a long", "setting selectedIndex to an index with no tab leaves the attributes alone" | automated | covered |
| TE-27 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | The tab label is the tab's first child `label`; the panel content is all its other children. | label.html: "the tab label is the first label child, and other labels are panel content", "when the tab label is removed, the next label takes its place"; rendering.html: "text directly in a tab shows only while the tab is open" | testdriver | covered |
| TE-28 | [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) | A tab without a label gets one from the browser: a localized string with its position, which follows the tab, and goes away when the tab gets its own. | accessibility.html: "a tab without a label gets one from the browser", "the label the browser provides follows the tab's position"; label.html: "a tab without a label gets one in the strip, which can be clicked", "the arrow keys go through a tab without a label"; manual/assistive-technology-manual.html step 5 | testdriver, manual | partly: the wording and the language are manual |
| TE-99 | [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) | The provided label isn't in the DOM, and no selector matches it. | label.html: "the label the browser provides is not in the DOM" | automated | covered |
| TE-100 | [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) | While it has focus, its tab is the active element, matches `:focus`, and gets the key events. | label.html: "while the label the browser provides has focus, its tab is the active element" | testdriver | covered, but for the focus ring around the label |
| TE-101 | [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) | A click, Enter, or Space on it fires `click` at the tab, and opens the tab unless it is canceled. | label.html: "a click on the label the browser provides fires at the tab and can be canceled", "Enter and Space on the label the browser provides fire click at the tab" | testdriver | covered |
| TE-102 | [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) | An empty label is still the tab label. | label.html: "an empty label is not replaced" | testdriver | covered |
| TE-29 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | A tab label has no labeled control, even with `for` or a control inside. | label.html: "a tab label has no labeled control", "clicking a tab label with a for attribute selects the tab and leaves the control alone" | testdriver | covered |
| TE-30 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | Its activation behavior is to select its tab for the user. | events.html: "click() on a label runs its activation behavior"; label.html: "clicking an element inside a tab label selects the tab", "the activation behavior follows the click event: it can be canceled, and dispatched by script" | testdriver | covered |
| TE-31 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | Authors must not use `for` on a tab label, or interactive content in it; the content model. | — | — | untestable: requirements on authors, for conformance checkers |
| TE-32 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | `open` and `disabled` are boolean attributes; the browser sets `open` on the tab the user chooses. | events.html: "a click marks the chosen tab open, and only that one"; selection.html: "only an open attribute in no namespace marks a tab open, whatever its value" | testdriver | covered |
| TE-33 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | A disabled tab can't be chosen by the user, and its label is shown as disabled. | events.html: "clicking the open tab or a disabled tab does nothing"; manual/drawing-manual.html steps 1 and 5 | testdriver, manual | partly: how it looks is manual, since a browser may use its platform's style |
| TE-34 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | A disabled tab can be open, through `open`, script, or when all are disabled. | idl.html: "script can open a disabled tab"; selection.html: "the open tab is the one marked open, or else the first that isn't disabled, or else the first" | automated | covered |
| TE-35 | [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element) | A `tab` outside a `tabs` element has no open state, behavior, or special rendering. | idl.html: "a tab outside a tabs element is never open"; rendering.html: "a tab outside a tabs element renders its content"; label.html: "the label of a tab outside a tabs element is an ordinary label" | testdriver | covered |
| TE-36 | [#exclusivity](https://arronei.github.io/HTML-Additions/tabs-element/spec/#exclusivity) | Attribute change steps: setting `open` where it was missing removes it from the other tab children; only `open` and `disabled` in no namespace count. | selection.html: "setting open on a tab removes it from the others", "only an open attribute in no namespace marks a tab open, whatever its value", "nested tabs elements are independent" | automated | covered |
| TE-37 | [#exclusivity](https://arronei.github.io/HTML-Additions/tabs-element/spec/#exclusivity) | These steps run synchronously, in any tree. | selection.html: "exclusivity runs synchronously, and in a tree outside the document", "tabs work in a shadow tree" | automated | covered |
| TE-38 | [#exclusivity](https://arronei.github.io/HTML-Additions/tabs-element/spec/#exclusivity) | Insertion steps: an inserted tab marked `open` loses the attribute when another has it, so the first in the markup wins. | selection.html: "when the markup marks two tabs open, the first wins", "inserting a tab marked open when another is open removes the inserted one's attribute", "when two tabs marked open are inserted together, the first wins", "a cloned tabs element has its own open tab"; parsing.html: "tabs from the HTML parser: one tab is open, and toggle fires at it" | automated | covered |
| TE-39 | [#exclusivity](https://arronei.github.io/HTML-Additions/tabs-element/spec/#exclusivity) | Removing steps: the old parent's selected tab is updated. | events.html: "removing the open tab fires toggle at it and at the tab that opens instead"; selection.html: "removing and inserting the open tab" | automated | covered |
| TE-40 | [#the-tab-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-idl) | `HTMLTabElement` inherits from `HTMLElement`; `open` reads the open state, and `disabled` reflects. | idl.html: "the interfaces inherit from HTMLElement and have the attributes the IDL says", "open reads the open state, and setting it opens the tab or removes the attribute", "disabled reflects its content attribute" | automated | covered |
| TE-41 | [#the-tab-idl](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-idl) | Setting `open` to true selects the tab; to false removes the attribute, and the selected tab is worked out again. | idl.html: "open reads the open state, and setting it opens the tab or removes the attribute", "setting open outside a tabs element and in one" | automated | covered |
| TE-42 | [#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events) | `toggle` is a task on the DOM manipulation task source. | events.html: "toggle fires in a task on the same task source as the toggle events of details", "switching tabs from script fires toggle at both tabs a task later, and no change event" | automated | covered |
| TE-43 | [#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events) | A pending `toggle` is replaced, and keeps its first old state: one event per tab, queued at the last change, whose states can be equal. | events.html: "changes in one task fire one toggle event per tab", "opening another tab and going back in one task fires toggle at both, with equal states" | automated | covered |
| TE-44 | [#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events) | `toggle` and `beforetoggle` are `ToggleEvent`s that don't bubble, and only `beforetoggle` is cancelable; `change` is an `Event` that bubbles. | events.html: "the interfaces and flags of beforetoggle, change, and toggle" | testdriver | covered |
| TE-45 | [#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events) | The browser fires them ([firing an event](https://dom.spec.whatwg.org/#concept-event-fire): they are trusted). | events.html: "the events are trusted" | testdriver | covered |
| TE-46 | [#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events) | The script examples: loading a tab's content once, and the open tab in the address. | examples.html: "the script examples: the attributes, the events, and the open tab in the address" | testdriver | covered |
| TE-47 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Tab labels are focusable areas; any label can be focused by a click or from script. | focus.html: "script can focus the label of every tab", "a click focuses the label, of a disabled tab too" | testdriver | covered |
| TE-48 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Only the selected tab's label is in the Tab order. | keyboard.html: "the tab strip is one stop in the tab order, at the open tab's label", "Tab from the label goes into the open panel", "with activation="manual", the tab stop stays at the open tab's label"; focus.html: "the Tab order of nested tabs" | testdriver | covered |
| TE-49 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Labels of disabled tabs are focusable, but not in the Tab order. When the open tab is disabled, the stop is the first tab that isn't, in the open tab's place in the order. | focus.html: "a click focuses the label, of a disabled tab too", "when the open tab is disabled, the Tab stop is the first tab that is not" | testdriver | covered |
| TE-50 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | An explicit `tabindex` on a label overrides this. | focus.html: "an explicit tabindex on a label overrides the roving one" | testdriver | covered |
| TE-51 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Right (or Down) moves to the next tab and Left (or Up) to the previous one, wrapping around, by orientation. | keyboard.html: "the left and right arrow keys move to the previous and next tab, and open it", "the up and down arrow keys do nothing in horizontal tabs", "vertical tabs: wrapping, disabled tabs, Home and End, and manual activation", "the keys in a set of one tab", "the writing mode doesn't change the arrow keys" | testdriver | covered |
| TE-52 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Home and End move to the first and the last tab. | keyboard.html: "Home and End go to the first and last tab, disabled or not" | testdriver | covered |
| TE-53 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Left and Right swap when the element's directionality is right-to-left. | keyboard.html: "in right-to-left tabs, the left and right arrow keys swap", "right to left: wrapping, Home, End, and vertical tabs", "the arrow keys swap with the directionality of the element, not with the CSS direction property", "dir="auto" can make the arrow keys swap" | testdriver | covered |
| TE-54 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | The keys work while a tab label has focus, in its own `tabs` element. | keyboard.html: "the keys move only in the strip that has focus, and not from inside a panel"; focus.html: "the arrow keys do nothing while a panel stop has focus" | testdriver | covered |
| TE-103 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Moving to a tab scrolls its label into view, to the nearest edge. | focus.html: "moving to a tab scrolls it into view, and scrolls nothing when it already is"; pseudo-elements.html: "a strip that scrolls shows the label that gets focus" | testdriver | covered |
| TE-104 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | The keys pass over a tab that isn't reachable (its label is hidden, `visibility: hidden`, or inert), and the strip stop is never such a tab. | focus.html: "the arrow keys pass over a hidden label", "the arrow keys pass over a hidden tab", "the keys pass over a label with visibility: hidden", "the keys pass over an inert label", "when the open tab is hidden, the Tab key stops at the first one that shows" | testdriver | covered |
| TE-94 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Moving is the default action of `keydown`. With Ctrl, Alt, or Meta held down the keys keep their usual meaning. | keyboard.html: "canceling keydown stops the keys", "the keys do nothing to the tabs while Ctrl is held down" | testdriver | covered |
| TE-55 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | The keys stop on disabled tabs without opening them. | keyboard.html: "the arrow keys stop on a disabled tab without opening it"; examples.html: "the example of a disabled tab and the keyboard" | testdriver | covered |
| TE-56 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Focus moves first, then the tab is selected for the user, so a canceled switch leaves focus on the target's label. | keyboard.html: "an arrow key moves focus, then fires the events of the switch", "an arrow key whose switch is canceled moves focus and keeps the open tab"; examples.html: "the example of a canceled switch and focus" | testdriver | covered |
| TE-57 | [#keyboard](https://arronei.github.io/HTML-Additions/tabs-element/spec/#keyboard) | Enter and Space on a label fire `click` at it, which runs its activation behavior: Enter when it is pressed, Space when it is released. | keyboard.html: "with activation="manual", Enter and Space open the focused tab", "Enter and Space open the focused tab in the Automatic state, and do nothing when it is open", "Enter acts when it is pressed, and Space when it is released", "Space does nothing if focus moves while it is down, or if the page cancels keydown or keyup" | testdriver | covered |
| TE-58 | [#leaving-the-strip](https://arronei.github.io/HTML-Additions/tabs-element/spec/#leaving-the-strip) | From the label of a tab that isn't open, Tab and Shift+Tab start from the selected tab's label. | keyboard.html: "Tab from a label before the open tab's goes straight into the open panel", "Tab from a label after the open tab's goes straight into the open panel", "Shift+Tab from a label after the open tab's goes before the tabs, not to the open tab's label", "Tab from a disabled tab's label goes straight into the open panel"; examples.html: "the example of leaving the tab strip" | testdriver | covered |
| TE-59 | [#leaving-the-strip](https://arronei.github.io/HTML-Additions/tabs-element/spec/#leaving-the-strip) | No focus or blur events fire at that label for this. | focus.html: "leaving the strip from a closed tab's label fires no focus events at the open tab's label" | testdriver | covered |
| TE-60 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | The selected tab is a panel stop if nothing in its panel content is in the Tab order. | keyboard.html: "a panel that holds something focusable is not a Tab stop", "only content in the tab order stops a panel being a Tab stop"; focus.html: the 15 subtests "a panel that holds … is a Tab stop" and "… is not a Tab stop" | testdriver | covered |
| TE-61 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | A panel stop is focusable, and comes right after the strip in the Tab order. | keyboard.html: "Shift+Tab goes back through a text-only panel and then the strip", "Tab from a label that isn't open goes to the open text-only panel"; focus.html: "script can focus a panel stop, which then matches :focus and :focus-visible"; revealing.html: "a link to a tab with nothing to focus in its panel focuses the panel"; examples.html: "the panel stop example" | testdriver | covered |
| TE-62 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | Clicking in the panel doesn't focus it. | focus.html: "clicking in a panel stop does not focus it" | testdriver | covered |
| TE-63 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | A focused panel stop matches `:focus` and `:focus-visible`, and the focus ring is around its `::tab-panel`. | focus.html: "script can focus a panel stop, which then matches :focus and :focus-visible"; manual/drawing-manual.html step 3 | automated, manual | partly: where the ring is drawn is manual, since a browser may draw any ring |
| TE-64 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | A tab that is no panel stop isn't focusable without a `tabindex` attribute. | focus.html: "a tab is focusable only while it is a panel stop, or has a tabindex attribute" | automated | covered |
| TE-65 | [#panel-stop](https://arronei.github.io/HTML-Additions/tabs-element/spec/#panel-stop) | A focused tab that stops being a panel stop keeps focus until focus moves. | focus.html: "a panel that has focus keeps it when something focusable is added" | automated | partly: whether that includes a tab that closes isn't clear (ambiguity 3) |
| TE-66 | [#pointer](https://arronei.github.io/HTML-Additions/tabs-element/spec/#pointer) | A click on a tab label selects its tab, unless it is disabled. | events.html: "clicking a tab's label opens it and fires change, then toggle", "clicking the open tab or a disabled tab does nothing" | testdriver | covered |
| TE-67 | [#revealing](https://arronei.github.io/HTML-Additions/tabs-element/spec/#revealing) | Closed content is hidden as with `hidden="until-found"`: find-in-page finds it, and the tab opens. | manual/find-in-page-manual.html steps 1 to 4 | manual | partly: manual only, as no API drives find-in-page |
| TE-68 | [#revealing](https://arronei.github.io/HTML-Additions/tabs-element/spec/#revealing) | A fragment link to an element in a closed tab opens it, and scrolls to the target. | revealing.html: "a link to an element in a closed tab opens the tab", "following a link opens the tab, then scrolls to the target", "a link into other hidden content in a closed tab opens both", "which links open a tab" | automated | covered |
| TE-69 | [#revealing](https://arronei.github.io/HTML-Additions/tabs-element/spec/#revealing) | A link to the `tab` itself opens it, nested tabs all open, and a disabled tab opens. | revealing.html: "a link to a tab opens it", "a link into nested tabs opens each of them", "a link opens a disabled tab too, without a change event" | automated | covered |
| TE-70 | [#revealing](https://arronei.github.io/HTML-Additions/tabs-element/spec/#revealing) | Loading a page with the fragment does the same. | revealing.html: "loading a page with a fragment that names an element in a closed tab opens the tab", "loading a page with a fragment that names a closed tab opens the tab" | automated | covered |
| TE-97 | [#revealing](https://arronei.github.io/HTML-Additions/tabs-element/spec/#revealing) | The closed tabs around the target are collected before anything is revealed, and each opens if it is still closed. | revealing.html: "a closed tab around the target opens even if a beforematch listener moves the target out of it", "a link into other hidden content in a closed tab opens both" | automated | covered |
| TE-71 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | `::tab-list` is a tree-abiding pseudo-element of `tabs`, whose box is the first inside the element's, before `::before`, with the labels' boxes in it in tree order. | pseudo-elements.html: "which selectors parse", "::tab-list is a box around the labels, above the panel", "the labels are the items of ::tab-list", "::tab-list comes before ::before"; rendering.html: "::tab-list and ::tab-panel are supported selectors" | automated | covered |
| TE-72 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | A tab generates no box; its panel content is in its `::tab-panel`, after the strip. | pseudo-elements.html: "::tab-panel is one box around the open tab's content", "each tab's ::tab-panel can be styled apart", "display: none on a part hides what is in it"; rendering.html: "the content of a panel lays out as in one block" | automated | covered |
| TE-73 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | The labels stay in the DOM, in their tabs, and inherit from them. | pseudo-elements.html: "what the parts and the labels inherit"; rendering.html: "rendering changes nothing in the DOM" | automated | covered |
| TE-74 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | The suggested styles, or ones that look and behave alike: the row and the column, one block per panel, closed panels hidden and taking no space. | rendering.html: "a closed panel takes no space", "the blocks in a panel stack, in horizontal tabs", "the blocks in a panel stack, in vertical tabs", "the layout follows the orientation attribute as it changes", "the tab strip in right-to-left tabs"; pseudo-elements.html: "::tab-list in vertical tabs" | automated | covered |
| TE-75 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | Closed panels keep `content-visibility: hidden`, so a page that sets `display` on `::tab-panel` doesn't show them. | pseudo-elements.html: "a page that sets display on ::tab-panel does not show the closed panels"; focus.html: "nothing in a closed panel can be focused" | testdriver | covered |
| TE-76 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | The suggested look of labels: arrow cursor, unselectable text, a mark on the open one that shows in forced colors and is on the panel's side, gray when disabled, and the strip's line. | rendering.html: "the styles of tab labels, which the page can override", the 4 subtests "the mark on the open tab's label shows in forced colors and is on the panel's side, in … tabs"; manual/drawing-manual.html steps 1, 2, and 4 | automated, manual | partly: that a mark, the line, and the gray are there is manual, since a browser may use its platform's style |
| TE-95 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | The `hidden` attribute hides a `tabs` element, a tab, and a tab label. | rendering.html: "the hidden attribute hides the tabs element, a tab, and a tab label, in horizontal tabs" and "… in vertical tabs" | automated | covered |
| TE-77 | [#layout](https://arronei.github.io/HTML-Additions/tabs-element/spec/#layout) | Authors can change every part. | reftests/styled-strip.html; reftests/styled-vertical.html; rendering.html: "the styles of tab labels, which the page can override" | reftest | covered |
| TE-78 | [#strip-overflow](https://arronei.github.io/HTML-Additions/tabs-element/spec/#strip-overflow) | The strip doesn't wrap; labels that don't fit shrink, then overflow. | rendering.html: "labels that don't fit stay in one row" | automated | covered |
| TE-79 | [#strip-overflow](https://arronei.github.io/HTML-Additions/tabs-element/spec/#strip-overflow) | `overflow-x: auto` or `flex-wrap: wrap` on `::tab-list` makes it scroll or wrap, and focus scrolls a label into view. | pseudo-elements.html: "a strip that scrolls shows the label that gets focus", "a strip that wraps" | testdriver | covered |
| TE-80 | [#selectors](https://arronei.github.io/HTML-Additions/tabs-element/spec/#selectors) | `:open` matches a tab whose open state is true. | rendering.html: ":open matches the open tab", ":open follows the open state, not the attribute" | automated | covered |
| TE-81 | [#fallback](https://arronei.github.io/HTML-Additions/tabs-element/spec/#fallback) | `selector(::tab-list)` and `'HTMLTabsElement' in window` tell whether the feature is there. | pseudo-elements.html: "which selectors parse"; idl.html: "tabs and tab elements have their own interfaces" | automated | covered |
| TE-82 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | `tabs` is generic; the strip is a `tablist` with `aria-orientation`, whose children are the labels. | accessibility.html: "only the open tab is a tabpanel"; manual/assistive-technology-manual.html steps 1 and 2 | testdriver, manual | partly: the `tablist` is a pseudo-element, which testdriver.js can't reach |
| TE-83 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | A label is a `tab`, named by its text. | accessibility.html: "each tab's label is a tab, named by its text", "only tab labels have the tab role", "the names of the tab and the panel follow the label's text" | testdriver | covered |
| TE-84 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | `aria-selected`, `aria-disabled`, `aria-controls` while the tab is open, the position, and the number of tabs, which count the exposed ones. | manual/assistive-technology-manual.html steps 1 to 3 | manual | partly: manual only; testdriver.js reads the role and the name |
| TE-85 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | An open tab is a `tabpanel` named by its label. | accessibility.html: "the open tab is a tabpanel named by its label"; manual/assistive-technology-manual.html step 4 | testdriver, manual | covered |
| TE-86 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | Closed panels aren't exposed. | accessibility.html: "only the open tab is a tabpanel"; manual/assistive-technology-manual.html step 1 | testdriver, manual | covered |
| TE-87 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | Authors' `role` and `aria-*` attributes override these. | accessibility.html: "the page's role and aria attributes override the built-in ones" | testdriver | covered |
| TE-88 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | User agents must make the open tab visible without color. | rendering.html: the 4 subtests "the mark on the open tab's label shows in forced colors and is on the panel's side, in … tabs"; manual/drawing-manual.html step 4 | automated, manual | partly: script checks only that the mark isn't a box shadow alone, since the mark is the browser's choice |
| TE-89 | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y) | Authors who change the look of the tabs must keep it visible which tab is open and which label has focus. | — | — | untestable: a requirement on authors |
| TE-90 | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html) | The `tab` start tag parses like that of an unknown element. | parsing.html: "a tab holds paragraphs, tables, and lists", "a tab start tag does not close an open tab" | automated | covered |
| TE-96 | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html) | The `tabs` and `tab` end tags are handled as that of `details` is: they close what is open inside their element. | parsing.html: "a tab end tag closes a paragraph whose end tag was left out", "a tabs end tag closes what is open in its own element" | automated | covered |
| TE-98 | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html) | The `tabs` start tag is handled as that of `details` is: it closes an open `p` element. | parsing.html: "a tabs start tag closes a paragraph", "a paragraph left open before the tabs element does not break it apart" | automated | covered |
| TE-91 | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html) | Edits to the HTML Standard, CSS Pseudo-Elements, and HTML-AAM. | — | — | untestable: edits to other documents; what they change is in the rows above |
| TE-92 | [#security-privacy](https://arronei.github.io/HTML-Additions/tabs-element/spec/#security-privacy) | Browsers should use the mitigations for find-in-page that `details` has, such as opening a tab only for the match the user moves to. | manual/find-in-page-manual.html step 5 | manual | partly: manual only |
| TE-93 | [#security-privacy](https://arronei.github.io/HTML-Additions/tabs-element/spec/#security-privacy) | The suggested styles use system colors only. | — | — | untestable: a statement about the spec's own style sheet; a browser may use its platform's style |

## Changes to existing subtests (approved by the owner 2026-12-23)

No subtest was renamed or removed. Two changes reach existing subtests:

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| **Loosened:** accessibility.html "a tab without a label gets one from the browser" | The name of the second tab had to be exactly "Tab 2". | The name has to contain the tab's position, 2, in any script's digits. | It fails a correct browser in another language. [#the-tab-element](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-tab-element): "the user agent provides one: a localized string such as "Tab" followed by the tab's position, for example "Tab 2"". |
| events.html: every existing subtest that waits for `toggle`, through `nextTask()` in resources/tabs.js | Waited for one 0 ms timer. | Waits for the `toggle` of a `details` element opened at that moment, then for the timer. The assertions are the same. | It could fail a correct browser (Chromium isn't one: a model that queues its events on the right source passes with either version there).<br><br>[#events](https://arronei.github.io/HTML-Additions/tabs-element/spec/#events): "Queue an element task given the DOM manipulation task source". A timer is on another task source, and a browser may run it before a task that was queued earlier.<br><br>Tasks on one source run in order, so the `details` event comes after every `toggle` queued before it.<br><br>The new wait is longer, so these subtests alone no longer catch a `toggle` that is queued a microtask or a task late; "removing the open tab fires toggle at it and at the tab that opens instead" used to, and the polyfill now passes it.<br><br>New subtests catch that instead: "toggle fires in a task on the same task source as the toggle events of details", and the 4 "… queues the toggle events at once". |

## Changes to existing subtests (approved by the owner 2026-12-23)

One subtest, one assertion message, and one manual step changed with the spec:

| Test | Old | New | Why |
| --- | --- | --- | --- |
| parsing.html "a tabs start tag does not close a paragraph" | The `tabs` element is in the paragraph, with the text after it | Renamed "a tabs start tag closes a paragraph". The `tabs` element follows the paragraph, and the text after it is outside | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html): "The `tabs` start tag closes an open `p` element, as the start tags of `details` and `div` do." |
| parsing.html "a tab start tag does not close an open tab", the message only | "the end tag of a tab can't be left out: the parser needs no change, so a second tab start tag nests" | "the end tag of a tab can't be left out: the start tag parses like that of any unknown element, so a second tab start tag nests" | [#changes-to-html](https://arronei.github.io/HTML-Additions/tabs-element/spec/#changes-to-html): "Nothing else in the HTML parser changes. The `tab` start tag parses like that of any unknown element today". |
| manual/drawing-manual.html step 4, "The page can't take the focus ring away" | A label with `outline: none` had to show some sign of focus. | Removed. Step 5 is step 4 now. | [#a11y](https://arronei.github.io/HTML-Additions/tabs-element/spec/#a11y): "Authors who change the look of the tabs must keep this, and must keep it visible which label has focus." It is a requirement on authors. |

## Polyfill results

`node tools/run-tests.mjs --polyfill tabs-element/`: 166 of 224 subtests pass, and the 58 in
[expected-failures.json](../polyfill/expected-failures.json) fail. (Without the slash at the end, the run includes tabs-element-v2.)

**Limit of script** (1): no script could pass it.

| Subtest | Why |
| --- | --- |
| events.html "the events are trusted" | Only the browser can fire a trusted `ToggleEvent` at a `tab`. |

**Polyfill gap** (49): script could do it, and the polyfill doesn't.

| Subtests | Why |
| --- | --- |
| pseudo-elements.html, all 12; reftests/styled-strip.html and reftests/styled-vertical.html; rendering.html "::tab-list and ::tab-panel are supported selectors" (15) | There is no `::tab-list` or `::tab-panel`. A script would have to rewrite the page's style sheets and move the labels and the content into boxes of its own, as the second reference model below does. |
| rendering.html ":open matches the open tab", ":open follows the open state, not the attribute" (2) | `:open` isn't extended. |
| rendering.html "the content of a panel lays out as in one block", "the blocks in a panel stack, in vertical tabs", "labels that don't fit stay in one row" (3) | The `tabs` element is itself a wrapping flexbox, or a grid, and each child of the open tab is an item of it. |
| rendering.html "rendering changes nothing in the DOM" (1) | The polyfill adds attributes, wrappers, and a `tablist` element to the markup. |
| focus.html "a tab is focusable only while it is a panel stop, or has a tabindex attribute", "script can focus a panel stop, which then matches :focus and :focus-visible", "clicking in a panel stop does not focus it", "a panel that holds nothing is a Tab stop"; revealing.html "a link to a tab with nothing to focus in its panel focuses the panel" (5) | The panel's first element stands in for the `tab`, which is `display: contents`, and takes focus from the Tab key only. |
| focus.html "leaving the strip from a closed tab's label fires no focus events at the open tab's label" (1) | The polyfill focuses that label on the way. |
| label.html "a tab label has no labeled control", "when the tab label is removed, the next label takes its place", "the label of a tab outside a tabs element is an ordinary label" (3) | `label.control` isn't overridden. |
| label.html "the label the browser provides is not in the DOM", "while the label the browser provides has focus, its tab is the active element", "a click on the label the browser provides fires at the tab and can be canceled" (3) | The polyfill adds a `label` element to the tab. |
| idl.html "the interfaces inherit from HTMLElement and have the attributes the IDL says", "tabs is an HTMLCollection of the HTML tab children", "the elements can be customized built-in elements, whose reactions run before a setter returns" (3) | The interfaces and the collection are stand-ins, and `customElements.define()` isn't extended. |
| selection.html "exclusivity runs synchronously, and in a tree outside the document", "when two tabs marked open are inserted together, the first wins", "nested tabs elements are independent", "tabs work in a shadow tree"; events.html "inserting and removing tabs fires toggle only where the open tab changes", "removing the open tab queues the toggle events at once", "marking another tab open queues the toggle events at once", "moving another tab to the front queues the toggle events at once"; parsing.html "tabs from the HTML parser: one tab is open, and toggle fires at it" (9) | A mutation observer sees changes a microtask late, all together, and only in the document. |
| parsing.html "a tabs start tag closes a paragraph", "a paragraph left open before the tabs element does not break it apart", "a tab end tag closes a paragraph whose end tag was left out", "a tabs end tag closes what is open in its own element" (4) | The browser's own parser knows neither the start tag nor the end tags. A script would have to replace every way into the parser with a parser of its own. |

**Polyfill bug** (7): what it does is wrong.

| Subtest | Why |
| --- | --- |
| accessibility.html "the page's role and aria attributes override the built-in ones" | It writes over the page's `role`. |
| examples.html "the first example" | The `table` in the closed "Specs" tab still shows: it is hidden with `hidden="until-found"`, which doesn't work on a table, as `content-visibility` doesn't apply to it. |
| focus.html "a panel that holds an inert link is a Tab stop" | It counts an inert link as something to focus. |
| focus.html "a panel that holds an editable element is not a Tab stop" | It doesn't count a `contenteditable` element. |
| idl.html "selectedIndex converts its value to a long" | It uses the value as it is, so 4294967298 isn't 2. |
| label.html "the activation behavior follows the click event: it can be canceled, and dispatched by script" | A canceled click still opens the tab. |
| selection.html "only an open attribute in no namespace marks a tab open, whatever its value" | An `open` attribute in a namespace opens the tab. |

## Mutation check

The polyfill fails too many subtests to catch mutants, so two reference models were written in a scratch folder from
the spec's algorithms. Model B has the behavior, with synchronous exclusivity and the real `label.control`, `focus()`,
and Tab order.

It passed 168 of the 197 subtests there were then. Model R is model B with real boxes for `::tab-list` and
`::tab-panel`. It passes the pseudo-element subtests and the reftests, 147 in all, since moving the labels breaks what
depends on the DOM.

Together they pass 193, at 1024x768 and at Chromium's 800x600, with the same results in every run at 800x600. (At
1024x768 "::tab-list is a box around the labels, above the panel" failed once in model R, which applies the page's
styles only when the page has loaded.) The other four can't pass in a model:

- events.html "the events are trusted", and idl.html "the elements can be customized built-in elements, whose reactions run before a setter returns". What they
  check does pass in stock Chromium for `details` (its `toggle` is trusted) and for a customized `ol` (its reactions run before the setter returns).
- rendering.html "rendering changes nothing in the DOM". Stock Chromium's `outerHTML` for a `tabs` element with one `open` attribute is what the subtest expects.
- pseudo-elements.html "what the parts and the labels inherit": the assertions about `::tab-list` and `::tab-panel` pass in model R. Those that a label inherits from
  its tab fail there, because the model moves the label. In stock Chromium, a label in a tab with the same rules has the computed values they expect.

Then 69 wrong implementations that differ in behavior the tests are meant to catch, each a model changed in one plausible way, were run against every test. 68 (57 of model B and 11 of
model R) fail at least one subtest that the model passes:

| Wrong implementation | Subtests that fail | For example |
| --- | --- | --- |
| The arrow keys skip disabled tabs | 5 | keyboard.html "the arrow keys stop on a disabled tab without opening it" |
| Activation="manual" is ignored | 10 | keyboard.html "with activation="manual", the arrow keys, Home and End move focus and do not open a tab" |
| In the Manual state, Enter opens but Space does not | 1 | keyboard.html "with activation="manual", Enter and Space open the focused tab" |
| A refused switch also stops focus moving | 3 | keyboard.html "an arrow key whose switch is canceled moves focus and keeps the open tab" |
| The arrow keys stop at the ends | 6 | keyboard.html "the left and right arrow keys move to the previous and next tab, and open it" |
| Arrow keys in a panel move the strip | 2 | focus.html "the arrow keys do nothing while a panel stop has focus" |
| All four arrow keys work in every orientation | 3 | keyboard.html "each arrow key works in one orientation only" |
| The arrow keys follow the CSS direction property, not the directionality | 1 | keyboard.html "the arrow keys swap with the directionality of the element, not with the CSS direction property" |
| Home and End swap in right-to-left tabs | 1 | keyboard.html "right to left: wrapping, Home, End, and vertical tabs" |
| Tab from the label of a closed tab stops on the open tab’s label | 10 | keyboard.html "Tab from a label before the open tab's goes straight into the open panel" |
| Every label is a Tab stop | 36 | keyboard.html "the tab strip is one stop in the tab order, at the open tab's label" |
| A panel is never a Tab stop | 22 | focus.html "script can focus a panel stop, which then matches :focus and :focus-visible" |
| The open panel is always a Tab stop | 20 | focus.html "a panel that holds a link is not a Tab stop" |
| A tabindex="-1" element in the panel stops it being a Tab stop | 2 | focus.html "a panel that holds a link with tabindex="-1" is a Tab stop" |
| A disabled first tab is open by default | 4 | selection.html "the open tab is the one marked open, or else the first that isn't disabled, or else the first" |
| A tab marked open is ignored if it is disabled | 5 | idl.html "script can open a disabled tab" |
| With no tab marked open, the first choice sticks | 5 | selection.html "with no tab marked open, the open tab follows every change in the order and in disabled" |
| Inserting a second tab marked open keeps both attributes | 5 | selection.html "inserting a tab marked open when another is open removes the inserted one's attribute" |
| An inserted tab marked open takes over | 5 | selection.html "inserting a tab marked open when another is open removes the inserted one's attribute" |
| Exclusivity runs only in a document | 3 | selection.html "exclusivity runs synchronously, and in a tree outside the document" |
| The browser marks the default tab with open | 23 | selection.html "the open tab is worked out again when tabs are removed, disabled, or moved" |
| Taking open off the open tab leaves it open | 3 | idl.html "open reads the open state, and setting it opens the tab or removes the attribute" |
| Toggle events are not coalesced | 4 | events.html "changes in one task fire one toggle event per tab" |
| Toggle fires at once | 9 | events.html "switching tabs from script fires toggle at both tabs a task later, and no change event" |
| Toggle fires at the tab that opens first | 7 | events.html "toggle fires at the tab that closes first, then at the one that opens" |
| Toggle fires from a 4 ms timer | 11 | events.html "toggle fires in a task on the same task source as the toggle events of details" |
| Toggle fires in the next rendering update | 11 | events.html "toggle fires in a task on the same task source as the toggle events of details" |
| Toggle fires in a microtask | 1 | events.html "toggle fires in a task on the same task source as the toggle events of details" |
| Tabs is a new collection each time | 2 | idl.html "tabs is an HTMLCollection of the HTML tab children" |
| A panel stop focused by script does not match :focus-visible | 2 | focus.html "script can focus a panel stop, which then matches :focus and :focus-visible" |
| A focused panel loses focus when something focusable is added | 1 | focus.html "a panel that has focus keeps it when something focusable is added" |
| Orientation returns invalid values as they are | 4 | idl.html "orientation reflects its content attribute, limited to known values" |
| The provided label stays when the page adds its own | 1 | accessibility.html "the label the browser provides follows the tab's position" |
| The strip runs left to right in right-to-left tabs | 1 | rendering.html "the tab strip in right-to-left tabs" |
| No toggle for the tab that is open first | 2 | events.html "inserting and removing tabs fires toggle only where the open tab changes" |
| Change fires for changes by script | 12 | events.html "switching tabs from script fires toggle at both tabs a task later, and no change event" |
| Change does not bubble | 4 | events.html "click() on a label runs its activation behavior" |
| Script changes fire beforetoggle and can be refused | 8 | events.html "script changes fire no beforetoggle and can't be canceled" |
| Beforetoggle fires at the chosen tab first | 12 | events.html "choosing a tab fires beforetoggle at the open tab, then at the chosen tab, then change" |
| Only the chosen tab’s beforetoggle can refuse | 4 | events.html "canceling beforetoggle at the tab about to close keeps it open" |
| Nothing is checked again after the beforetoggle listeners | 7 | events.html "a tab disabled by a beforetoggle listener does not open" |
| Choosing the tab that is open sets its attribute and fires change | 2 | events.html "choosing the open tab or a disabled tab fires no beforetoggle" |
| A click opens a disabled tab | 10 | events.html "clicking the open tab or a disabled tab does nothing" |
| A canceled click still opens the tab | 1 | label.html "the activation behavior follows the click event: it can be canceled, and dispatched by script" |
| A tab label still labels a control | 3 | label.html "a tab label has no labeled control" |
| Every label child of a tab is its tab label | 2 | label.html "the tab label is the first label child, and other labels are panel content" |
| A tab outside a tabs element is a working tab | 4 | idl.html "a tab outside a tabs element is never open" |
| :open and tab.open follow the attribute | 9 | events.html "beforetoggle fires before the switch, and change after it" |
| An open attribute in a namespace opens the tab | 1 | selection.html "only an open attribute in no namespace marks a tab open, whatever its value" |
| SelectedIndex clamps to the last tab | 1 | idl.html "setting selectedIndex to an index with no tab leaves the attributes alone" |
| Tabs includes tabs nested deeper | 6 | events.html "the events of nested tabs" |
| A link does not open a disabled tab | 1 | revealing.html "a link opens a disabled tab too, without a change event" |
| A link opens a tab as the user’s choice does: beforetoggle and change | 2 | revealing.html "a link fires toggle, and no beforetoggle or change" |
| A link opens only the innermost of nested tabs | 1 | revealing.html "a link into nested tabs opens each of them" |
| The browser’s roles win over the page’s | 1 | accessibility.html "the page's role and aria attributes override the built-in ones" |
| Closed tabs are exposed as panels | 1 | accessibility.html "only the open tab is a tabpanel" |
| The provided label’s number does not follow the position | 1 | accessibility.html "the label the browser provides follows the tab's position" |
| The provided label counts from 0 | 1 | accessibility.html "a tab without a label gets one from the browser" |
| The strip wraps by itself | 2 | rendering.html "labels that don't fit stay in one row" |
| ::tab-list comes after ::before | 1 | pseudo-elements.html "::tab-list comes before ::before" |
| Closed panels are hidden with display: none alone, so an author’s display shows their content | 1 | pseudo-elements.html "a page that sets display on ::tab-panel does not show the closed panels" |
| The panel does not fill the space beside a vertical strip | 1 | rendering.html "the blocks in a panel stack, in vertical tabs" |
| Orientation is matched in lower case only in the style sheet | 6 | pseudo-elements.html "::tab-list in vertical tabs" |
| Text directly in a closed tab still shows | 1 | rendering.html "text directly in a tab shows only while the tab is open" |
| The browser’s label styles beat the page’s | 6 | rendering.html "the styles of tab labels, which the page can override" |
| Label text can be selected | 1 | rendering.html "the styles of tab labels, which the page can override" |
| Focusing a label does not scroll the strip | 1 | pseudo-elements.html "a strip that scrolls shows the label that gets focus" |
| ::tab-panel is a grid that puts blocks side by side | 4 | reftests/styled-strip.html |

One wasn't caught: `toggle` fired from a **0 ms** timer. Chromium runs such a timer in the order it was queued, with the DOM manipulation tasks, so script can't tell them
apart there. With a 4 ms timer, a rendering update, or a microtask it is caught.

Two more change only what the browser may draw in its own style, so no automated test should fail them: a disabled label that isn't gray, and an open label with no underline.
[manual/drawing-manual.html](manual/drawing-manual.html) asks a person about both.

The subtests about the provided label, hidden tabs, and scrolling (2026-12-24) were checked apart. The first three
about the provided label that the polyfill fails pass in a model that draws the label as a pseudo-element, with the
`tab` as the element that has focus.

A polyfill that never scrolls, one that centers, one whose keys stop on hidden or inert tabs, and one that fills in
empty labels each fail at least one.

Subtests for when Enter and Space act (2026-12-24): polyfills that act when Space is pressed, that ignore a focus move
or a canceled `keyup`, or that open the tab without a `click` event each fail one or two.

The one about these keys on the provided label passes in a copy of the polyfill that fires `click` at the tab.

The other subtests that came later were checked with the polyfill, which passes all of them but the two about end tags. Each of these changes to a copy of it fails at least one:

| Wrong implementation | Subtests that fail | For example |
| --- | --- | --- |
| `<tabs hidden>` with vertical tabs shows | 1 | rendering.html "the hidden attribute hides the tabs element, a tab, and a tab label, in vertical tabs" |
| A tab label with `hidden` shows | 2 | rendering.html "the hidden attribute hides the tabs element, a tab, and a tab label, in horizontal tabs" |
| The mark on the open tab is a `box-shadow` | 4 | rendering.html "the mark on the open tab's label shows in forced colors and is on the panel's side, in horizontal tabs" |
| The mark is a border at a physical side | 2 | rendering.html "the mark on the open tab's label shows in forced colors and is on the panel's side, in right-to-left vertical tabs" |
| A canceled `keydown` still moves | 1 | keyboard.html "canceling keydown stops the keys" |
| The keys work with Ctrl held down | 1 | keyboard.html "the keys do nothing to the tabs while Ctrl is held down" |
| A button in a disabled `fieldset` counts as something to focus | 1 | focus.html "a panel that holds a button in a disabled fieldset is a Tab stop" |
| Revealing looks for closed tabs after `beforematch` has fired | 1 | revealing.html "a closed tab around the target opens even if a beforematch listener moves the target out of it" |

The two end-tag subtests fail in a browser that parses `tabs` and `tab` like unknown elements. Their expected trees are those that Chromium builds when the
tabs are `details` elements.

## Ambiguities

Where the spec leaves a question open, the tests take the reading noted, or stay out of it.

1. **Settled: the label of a tab that is open and disabled** is not a Tab stop, as a disabled button isn't one. The stop is then the first tab that
   isn't disabled (owner's decisions, 2026-12-23). The spec used to say both that it is a stop and that it isn't.
2. **Panel content and its descendants.** A panel stop has "no focusable area among the descendants of its panel content". A link that is itself a child of the tab is panel content, and not a descendant
   of it. The tests count it (focus.html "a panel that holds a link that is a child of the tab is not a Tab stop").
3. **A focused panel stop whose tab closes** "stops being a panel stop", so it "keeps focus until focus moves", but nothing of it is rendered any more, and HTML's focus fixup would move
   focus. Not tested.
4. **The author's `display` on `::tab-panel`.** In the suggested style sheet, `display: none` for closed panels loses to an author's `tab::tab-panel { display: grid }`. The content stays hidden by
   `content-visibility`, but the closed panels' empty boxes, with their padding, show. Should the rule be `!important`? The test only checks that the content stays hidden.
5. **Settled: interactive content.** `tabs` is in the element's Categories list and in "Changes to the HTML Standard".
6. **Settled: ancestor revealing** is written for HTML's algorithm, which collects the ancestors to reveal first and then reveals them. HTML's removing steps also have other parameters than the spec's; the
   tests check only the result.
7. **`selectedIndex` has no [CEReactions]**, although its setter sets an attribute, as `open`'s does. Not tested.
8. **Settled: the focus ring** of a label that a page restyles is a requirement on authors.
9. **Other children of `tabs`** "aren't rendered as part of the widget": not at all, or after it? Only `script` and `template`, which never render, are tested.
10. **`moveBefore()`.** The spec has insertion and removing steps but no moving steps, so moving a tab marked `open` into a set that has one leaves two attributes. Only a move in one set with none marked is tested.
11. **Keys.** Settled: moving is the default action of `keydown`, and does nothing with Ctrl, Alt, or Meta. Enter and Space fire `click`, at the moments they do for a button.
12. **Settled: the provided label** isn't in the DOM, and its tab is the active element while it has focus, as for a `details` element without a `summary`. It has a section of its own, [#the-provided-label](https://arronei.github.io/HTML-Additions/tabs-element/spec/#the-provided-label) (2026-12-24).
13. **`tabIndex`** on a label that has no `tabindex` attribute, and where a closed tab's label with `tabindex="0"` comes in the Tab order, aren't said. Not tested.
14. **Settled: `::before` on `tabs`** comes after `::tab-list`. The spec now says so in words (2026-12-24).
15. **Scrolling to a `tab`.** Following a link to a tab "opens the Shipping tab and scrolls to it" (#example-fragment), but a tab "generates no box of its own", so it isn't said what to scroll to. The
   tests check scrolling only for a target in the panel.
16. **Settled: a `tabs` start tag closes an open paragraph**, as a `details` start tag does (owner decision, 2026-12-23).
17. **A fragment that names the first tab while the page loads.** That tab is open by default, so revealing doesn't mark it `open`, and a tab marked `open` that is parsed later takes over. Not tested.
