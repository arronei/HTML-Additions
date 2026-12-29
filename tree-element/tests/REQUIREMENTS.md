# Tree element: requirements and tests

Every testable requirement in the [Tree Element spec](https://arronei.github.io/HTML-Additions/tree-element/spec/),
section by section, with the subtests that check it: explicit "must" statements, and what the spec states as plain
declaratives (definitions, algorithm steps, the IDL, events, the style sheet, the accessibility mapping).

"For later", the alternate proposals, and the open issues aren't rows. The table follows the spec as of 2026-12-23.
Selecting items and the current item are a second document, [Tree selection](../../tree-selection/), with tests of its
own.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js clicks, keys, and accessibility queries, run by `tools/run-tests.mjs`)
- **reftest** (a page that must look like its reference)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 122 requirements.

- **109 covered**
- **8 partly** (by eye, or in part)
- **0 gaps**
- **5 untestable**

Before this work there were 47 subtests in 8 files. Now there are 173 in 17 files (4 of them reftests), and 3 manual pages. None
passes in a browser without the feature, before or after, so [baseline-passes.json](baseline-passes.json) is empty. With the polyfill
133 pass and 40 are expected failures.

No browser implements the spec yet. See [What was run against what](#what-was-run-against-what) for how far the tests themselves are proven.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TR-1 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | `tree`, `branch`, and `leaf` are HTML elements with their own interfaces. | idl.html: "tree, branch, and leaf elements have their own interfaces", "the four interfaces, and what each inherits from" | automated | covered |
| TR-2 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | The child items of a `tree` or `branch` are its child `branch` and `leaf` elements, in tree order. A `leaf` has none. | idl.html: "items is an HTMLCollection that holds only child branches and leaves"; stray.html: "a stray item is not one of the tree's items" | automated | covered |
| TR-3 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | A tree's items are its child items and, after each, that item's descendant items, in tree order. | idl.html: "expandAll() and collapseAll() change exactly the tree's items"; keyboard.html: "Up, Down, Home, and End move between the visible items" | testdriver | covered |
| TR-4 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | Note: an item inside some other element is not one of the tree's items. | stray.html: "an item inside another element is not one of the tree's items" | testdriver | covered |
| TR-5 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | A `tree` is interactive content, so HTML's rule for clicks in a `label` applies to one inside a `label`. | rows.html: "a tree inside a label keeps its clicks" | testdriver | covered |
| TR-6 | [#the-tree-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-element) | Authoring: no `tree` in a `tree`, an accessible name for each tree, the content models. | — | — | untestable: requirements on authors, for conformance checkers |
| TR-7 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | `HTMLTreeElement` inherits from `HTMLElement`, is exposed on Window, and has a constructor. | idl.html: "the four interfaces, and what each inherits from", "customized built-in elements can extend the tree, branch, and leaf interfaces, which can't be constructed directly" | automated | covered |
| TR-8 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | Its members: `items` and `activeItem`, readonly, and `expandAll()` and `collapseAll()`. | idl.html: "each member is on the interface that the IDL puts it on", "the attributes and methods are Web IDL members, readonly where the IDL says so" | automated | covered |
| TR-9 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | `items` is a live `HTMLCollection` of the child items, the same object each time. | idl.html: "items is a live collection of the child items", "items is an HTMLCollection that holds only child branches and leaves", "the members of an empty tree, and of a tree outside the document" | automated | covered |
| TR-10 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | `activeItem` returns the active item, or null. | idl.html: "the members of an empty tree, and of a tree outside the document"; focus.html: "every visible item can be focused from script, and becomes the active item" | automated | covered |
| TR-11 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | `expandAll()` sets `open` to the empty string on each of the tree's items that is a branch without it. | idl.html: "expandAll() and collapseAll() open and close every branch", "expandAll() and collapseAll() change exactly the tree's items" | automated | covered |
| TR-12 | [#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl) | `collapseAll()` removes `open` from each of the tree's items that has it. | idl.html: "expandAll() and collapseAll() change exactly the tree's items" | automated | covered |
| TR-13 | [#the-branch-element](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-branch-element) | A branch with nothing nested under it is still a branch. | idl.html: "a branch with no items is still a branch"; rendering.html: "a closed branch, and an open one with no items, is one row high" | testdriver | covered |
| TR-14 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | An item's tree is its parent `tree`, or its parent branch's tree, or null. | idl.html: "level and parentItem come from the nesting, and nothing nests in a leaf", "the members of an empty tree, and of a tree outside the document"; stray.html: "a stray item is not one of the tree's items" | automated | covered |
| TR-15 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | A stray item must be rendered as an ordinary block of content: its text shows where it was written. | rendering.html: "an item inside a leaf shows as plain content and is not part of the tree"; stray.html: "a stray branch shows all of its content"; reftests/stray-items.html | automated + reftest | covered |
| TR-16 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | It has no toggle. | stray.html: "a stray branch has no toggle"; reftests/stray-items.html | automated + reftest | covered |
| TR-17 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | It can't be focused, opened, or activated. | stray.html: "a stray item can't be focused, and the keys skip it", "a label in a stray item is an ordinary label" | testdriver | covered |
| TR-18 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | The keys skip it. | stray.html: "a stray item can't be focused, and the keys skip it" | testdriver | covered |
| TR-19 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | It has no role. | stray.html: "a stray item is not a treeitem" | testdriver | covered |
| TR-20 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | A `label` inside it is not a row, so it keeps its labeled control and its activation behavior. | stray.html: "a label in a stray item is an ordinary label", "a control in a stray item stays in the tab order" | testdriver | covered |
| TR-21 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | Derived: an item becomes stray, and an item again, as it moves. | stray.html: "an item becomes stray, and stops being stray, when it moves" | automated | covered |
| TR-22 | [#items](https://arronei.github.io/HTML-Additions/tree-element/spec/#items) | An item's parent item is its parent branch, or null. Its level is 1 at the top, and one more for each branch around it. | idl.html: "level and parentItem come from the nesting, and nothing nests in a leaf", "the members of an empty tree, and of a tree outside the document" | automated | covered |
| TR-23 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | An item's row is its first `label` child. | rows.html: "only an item's first label child is its row", "the row need not be the item's first child" | testdriver | covered |
| TR-24 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | An item with no `label` child gets a row from the user agent, with localized text such as "Item". | accessibility.html: "an item without a label gets a row from the browser"; rows.html: "an item without a label is a usable row", "the row and the toggles that the user agent makes are not in the document"; [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 6 | testdriver + manual | covered (that the text is in the reader's language is manual) |
| TR-25 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | The row text is the row's descendant text content, with its white space trimmed and collapsed. | type-ahead.html: "type-ahead uses the row's text", "type-ahead goes by the text in the row, not by names from ARIA"; accessibility.html: "names from the author, from a row that changes, and of the controls in a row" | testdriver | partly: a run of white space inside can't be typed, and accessible names collapse it anyway |
| TR-26 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | A row has no labeled control, also with a `for` attribute or a labelable element in it. | rows.html: "a row has no labeled control" | automated | covered |
| TR-27 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | A click on it is not passed on to a control. | rows.html: "a click on a row is not passed on to a control" | testdriver | covered |
| TR-28 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | The row is not the label of a control in it. | rows.html: "a row has no labeled control"; accessibility.html: "a row does not name the controls in it" | testdriver | covered |
| TR-29 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | Nothing changes for a `label` anywhere else (also § 7). | rows.html: "a row has no labeled control", "only an item's first label child is its row" | automated | covered |
| TR-30 | [#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows) | Authoring: no `for` attribute on a row; an accessible name for each button. | — | — | untestable: requirements on authors |
| TR-31 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | `open` is a boolean attribute. The open state is true for a branch that has it, whatever its value, and false for a leaf. | idl.html: "open and disabled reflect, and only a branch has open", "open and disabled convert to a boolean, and any value of the content attribute counts"; rendering.html: ":open matches open branches" | automated | covered |
| TR-32 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | An item is visible if each branch around it is open. | rendering.html: "only the items of open branches show" | automated | covered |
| TR-33 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Toggle a branch, steps 1 and 3: nothing for a leaf, or when the branch is already as wanted. | events.html: "changes to the open content attribute, expandAll(), collapseAll(), and leaves fire no beforetoggle", "the open IDL attribute fires a cancelable beforetoggle, like the user's actions" | testdriver | covered |
| TR-34 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Step 4: fire `beforetoggle`, a cancelable `ToggleEvent` with `oldState` and `newState`, before the change. | events.html: "beforetoggle fires at a branch before the user opens or closes it", "the interfaces and attributes of the three events" | testdriver | covered |
| TR-35 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Step 5: a canceled event leaves the branch as it was. | events.html: "canceling beforetoggle keeps a branch as it was"; pointer.html: "the toggle closes a branch too, and fires beforetoggle" | testdriver | covered |
| TR-36 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Step 6: if a listener changed the branch, stop; go on if it is as before. | events.html: "a beforetoggle listener can open or close the branch itself", "a beforetoggle listener that leaves the branch as it was doesn't stop it" | testdriver | covered |
| TR-37 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Step 7: remove `open`, or set it to the empty string. | idl.html: "open and disabled convert to a boolean, and any value of the content attribute counts" | automated | covered |
| TR-38 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Note: `beforetoggle` fires for the toggle, the arrow keys, and activation, and for the `open` IDL attribute. (The note's "double-click" is ambiguity 1.) | events.html: "the open IDL attribute fires a cancelable beforetoggle, like the user's actions", "activating a branch fires activate, beforetoggle, and toggle in that order"; pointer.html: "the toggle closes a branch too, and fires beforetoggle" | testdriver | covered |
| TR-39 | [#branches](https://arronei.github.io/HTML-Additions/tree-element/spec/#branches) | Note: it doesn't for `setAttribute()`, the parser, `expandAll()`, `collapseAll()`, or a fragment link. | events.html: "changes to the open content attribute, expandAll(), collapseAll(), and leaves fire no beforetoggle", "a branch that is inserted open fires toggle"; revealing.html: "a fragment link fires toggle but no beforetoggle at the branches it opens" | testdriver | covered |
| TR-40 | [#states](https://arronei.github.io/HTML-Additions/tree-element/spec/#states) | `disabled` is a boolean attribute. The user can't activate an item that has it. | events.html: "a disabled item can be focused but not activated", "a disabled item with a link"; keyboard.html: "the keys on a disabled branch" | testdriver | covered |
| TR-41 | [#states](https://arronei.github.io/HTML-Additions/tree-element/spec/#states) | A disabled item can be focused, and a disabled branch opened and closed. | pointer.html: "a disabled branch can be focused and opened but not activated", "the toggle opens a disabled branch, and one whose row has a link"; keyboard.html: "the keys on a disabled branch" | testdriver | covered |
| TR-42 | [#states](https://arronei.github.io/HTML-Additions/tree-element/spec/#states) | It doesn't apply to the items inside. | events.html: "disabled doesn't apply to the items in a branch"; rendering.html: "the row of a disabled item is gray" | testdriver | covered |
| TR-43 | [#toggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#toggle-event) | `toggle` must be queued when an item's open state changes, by the user or by script: a task later, at the item. | events.html: "toggle fires at a branch a task after it opens or closes", "toggle fires for changes by script too" | testdriver | covered |
| TR-44 | [#toggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#toggle-event) | Also when an item is inserted open. | events.html: "a branch that is inserted open fires toggle" | automated | covered |
| TR-45 | [#toggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#toggle-event) | It is a `ToggleEvent` with `oldState` and `newState` that doesn't bubble and can't be canceled. | events.html: "the interfaces and attributes of the three events", "toggle and beforetoggle don't bubble to the branches and tree around a branch" | testdriver | covered |
| TR-46 | [#toggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#toggle-event) | Changes in one task fire one event, as for `details`. | events.html: "toggle events are coalesced, and a leaf fires none", "a branch opened and closed again in one task fires one toggle", "the content attribute added and removed again in one task fires one toggle" | automated | covered |
| TR-47 | [#beforetoggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#beforetoggle-event) | `beforetoggle` doesn't bubble, and can be canceled whoever asked. | events.html: "toggle and beforetoggle don't bubble to the branches and tree around a branch", "the open IDL attribute fires a cancelable beforetoggle, like the user's actions" | testdriver | covered |
| TR-48 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Activate, step 1: nothing for a disabled item. | events.html: "a disabled item can be focused but not activated", "a disabled item with a link" | testdriver | covered |
| TR-49 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Step 2: fire `activate`, an `Event` that bubbles and can be canceled, at the item. | events.html: "the interfaces and attributes of the three events", "activate fires at the innermost item only, and bubbles" | testdriver | covered |
| TR-50 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Step 3: a canceled event stops the rest. | events.html: "canceling activate keeps a branch from toggling", "canceling activate stops the link in the row too" | testdriver | covered |
| TR-51 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Step 4: run the activation behavior of the first descendant `a` element of the row with an `href`, and stop. | events.html: "activating a row with a link follows the link", "activating an item follows the first link in its row, and leaves a branch closed" | testdriver | covered |
| TR-52 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Step 5: otherwise toggle the branch. | events.html: "clicking a row fires activate, which toggles a branch", "activating a branch fires activate, beforetoggle, and toggle in that order" | testdriver | covered |
| TR-53 | [#activate-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#activate-event) | Derived: events that the user agent fires are trusted (DOM). | events.html: "the events of a click are trusted" | testdriver | covered |
| TR-54 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `HTMLTreeItemElement`: the base of the other two, with no constructor. | idl.html: "the four interfaces, and what each inherits from", "customized built-in elements can extend the tree, branch, and leaf interfaces, which can't be constructed directly" | automated | covered |
| TR-55 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `disabled`, `parentItem`, and `level` are on it, and `open` and `items` on `HTMLBranchElement` alone. | idl.html: "each member is on the interface that the IDL puts it on", "the attributes and methods are Web IDL members, readonly where the IDL says so" | automated | covered |
| TR-56 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `disabled` reflects. | idl.html: "open and disabled reflect, and only a branch has open", "open and disabled convert to a boolean, and any value of the content attribute counts" | automated | covered |
| TR-57 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `open` returns whether the attribute is there. Setting it toggles the branch, so it fires `beforetoggle` and can be refused. | events.html: "the open IDL attribute fires a cancelable beforetoggle, like the user's actions"; examples.html: "the open setter example" | automated | covered |
| TR-58 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `disabled` and `open` have `[CEReactions]`. | idl.html: "setting open and disabled runs custom element reactions" | automated | covered |
| TR-59 | [#the-item-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-item-idl) | `parentItem` returns the parent item. `level` returns the level, or 0 for a stray item. | idl.html: "level and parentItem come from the nesting, and nothing nests in a leaf"; stray.html: "a stray item is not one of the tree's items" | automated | covered |
| TR-60 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | Each item is a focusable area. | focus.html: "every visible item can be focused from script, and becomes the active item" | testdriver | covered |
| TR-61 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | The focus indicator is drawn around the row, not around the nested items. | rendering.html: "the focus indicator is around the row"; [manual/rendering-manual.html](manual/rendering-manual.html) step 3 | automated + manual | covered (by its computed outline, and by eye) |
| TR-62 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | The last focused item is set whenever one of the tree's items gains focus. | focus.html: "every visible item can be focused from script, and becomes the active item", "an item that moves to another tree" | testdriver | covered |
| TR-63 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | The active item is the last focused item, if it is still one of the tree's items, or its nearest visible ancestor. | focus.html: "the active item when the branches around the last focused item close", "an item that moves to another tree" | automated | covered |
| TR-64 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | Otherwise it is the first visible item. | keyboard.html: "focus enters at the first item, and returns to the last focused item"; focus.html: "the active item when items are removed" | testdriver | covered |
| TR-65 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | Only the stop item is in the tab order, and coming back returns to it. | keyboard.html: "the tree is one stop in the tab order", "focus enters at the first item, and returns to the last focused item"; focus.html: "each tree is a tab stop of its own, and an empty tree is none" | testdriver | covered |
| TR-122 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | The stop item is the active item, or, while that is disabled and has no focus in its row, the first visible item that isn't disabled, if there is one. | focus.html: "Tab enters the tree at an item that is not disabled" | testdriver | covered |
| TR-66 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | A row's controls, however many, are in the tab order only while their item is the stop item. | keyboard.html: "a control in a row is reached with Tab from that row only", "a row can hold several controls, reached with Tab in order"; focus.html: "a row control with a negative tabindex is no tab stop, and any control can be focused from script", "a control that is added to a row later" | testdriver | covered |
| TR-67 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | They can still be clicked, and focused from script. | pointer.html: "clicking a control in a row is left to the control"; focus.html: "a row control with a negative tabindex is no tab stop, and any control can be focused from script" | testdriver | covered |
| TR-68 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | If the focused item stops being visible, the focusing steps must run for the active item. | keyboard.html: "closing a branch around the focused item moves focus to that branch"; focus.html: "closing a branch around the focused item with the open IDL attribute moves focus", "closing a branch around the focused item with removeAttribute() moves focus", "closing a branch around the focused item with collapseAll() moves focus", "closing a branch elsewhere leaves focus where it is" | testdriver | covered |
| TR-69 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | If it is removed, focus is lost, and the active item is worked out again. | focus.html: "the active item when items are removed" | automated | covered |
| TR-70 | [#focus](https://arronei.github.io/HTML-Additions/tree-element/spec/#focus) | Shift+Tab goes back the same way. | focus.html: "Shift+Tab goes back through the tree the same way" | testdriver | covered |
| TR-71 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Down and Up move to the next and previous visible items, without wrapping. | keyboard.html: "Up, Down, Home, and End move between the visible items", "Up, Down, and End go in and out of open branches", "the arrow keys where there is nowhere to go" | testdriver | covered |
| TR-72 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Right opens a closed branch, and on an open one moves to its first child item. On a leaf it does nothing. | keyboard.html: "Left and Right open and close branches and move between levels", "the arrow keys where there is nowhere to go" | testdriver | covered |
| TR-73 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Left closes an open branch, and otherwise moves to the parent item, if there is one. | keyboard.html: "Left and Right open and close branches and move between levels", "the arrow keys where there is nowhere to go" | testdriver | covered |
| TR-74 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Home and End move to the first and last visible items. | keyboard.html: "Up, Down, Home, and End move between the visible items", "Up, Down, and End go in and out of open branches" | testdriver | covered |
| TR-75 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Enter and Space activate the item. | keyboard.html: "Enter and Space activate the focused item"; events.html: "activating an item follows the first link in its row, and leaves a branch closed" | testdriver | covered |
| TR-76 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | `*` opens the item and each of its siblings that is a branch, each with a `beforetoggle` that can be canceled. | keyboard.html: "* opens every branch at the focused item's level", "* from a leaf, on disabled branches, and on open ones", "* fires beforetoggle at each branch it opens, and a page can refuse one" | testdriver | covered |
| TR-77 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Keys pressed while focus is on a control inside a row are left to that control. | keyboard.html: "keys pressed in a control in a row are left to the control" | testdriver | covered |
| TR-78 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | When the tree's directionality is right-to-left, the left and right arrow keys swap. | keyboard.html: "in a right-to-left tree, the left and right arrow keys swap", "the arrow keys follow the directionality that the tree inherits", "the CSS direction property doesn't swap the arrow keys" | testdriver | covered |
| TR-79 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | Derived: only the user's key presses count, and not events that script dispatches (UI Events). | keyboard.html: "a key event that script dispatches does nothing" | testdriver | covered |
| TR-80 | [#keyboard](https://arronei.github.io/HTML-Additions/tree-element/spec/#keyboard) | The Command key takes the place of Control where the platform does so. | — | — | untestable: no key in this document uses Control |
| TR-81 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | The buffer is emptied after a short time, such as 500 ms. | keyboard.html: "typing a letter moves to the next visible item that starts with it"; type-ahead.html: "the same letter after a pause steps through the items that start with it" | testdriver | covered (a pause of 2 seconds counts as longer than "a short time") |
| TR-82 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | Each tree has its own buffer. | type-ahead.html: "each tree has a type-ahead buffer of its own" | testdriver | covered |
| TR-83 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | It takes any printable character other than a space or `*`, without Control, Alt, or Meta. | type-ahead.html: "typing "." moves to an item that starts with it", "typing "7" moves to an item that starts with it", "a space and * are not type-ahead", "Control with a letter is not type-ahead", "Alt with a letter is not type-ahead" | testdriver | covered (Meta isn't pressed: the platform may take it) |
| TR-84 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | Steps 2 and 3: one character, or the same one several times over, searches from after the item, and more from the item; the search wraps around. | type-ahead.html: "the same letter after a pause steps through the items that start with it", "the focused item is kept while it still matches", "several letters typed quickly narrow to the item that starts with all of them", "the same letter typed quickly steps through the items that start with it" | testdriver | covered |
| TR-85 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | Step 3: move to the first visible item whose row text starts with the buffer, or do nothing. | type-ahead.html: "type-ahead uses the row's text", "type-ahead looks at the visible items, disabled or not", "with no other match, focus stays" | testdriver | covered |
| TR-86 | [#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead) | The comparison ignores case, in a way suited to the row's language. | type-ahead.html: "type-ahead ignores case", "type-ahead ignores the case of what is typed" | testdriver | partly: the spec doesn't say what suits a language, so only ASCII letters are tested |
| TR-87 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 1: a click on a focusable element in the row makes the item the last focused item, and is left to the element. | pointer.html: "clicking a control in a row is left to the control", "a click on a link in a row is left to it", "a click on a text field in a row is left to it", "a click on a checkbox in a row is left to it", "a click on a select in a row is left to it", "a click on an element with a tabindex in a row is left to it", "a click on an element inside a button in a row is left to it", "after a click on a control its row is the active one" | testdriver | covered |
| TR-88 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 2: any other click on the row focuses the item. | pointer.html: "a click anywhere in a row activates its item"; events.html: "a disabled item can be focused but not activated" | testdriver | covered |
| TR-89 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 3: a click on the toggle toggles the branch and stops, also for a disabled item and one with a link. | pointer.html: "clicking a branch's toggle opens it without activating it", "the toggle closes a branch too, and fires beforetoggle", "the toggle opens a disabled branch, and one whose row has a link" | testdriver | covered |
| TR-90 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 3 on a leaf: nothing is toggled, and the leaf isn't activated. | pseudo-elements.html: "a click on a leaf's ::tree-toggle does not activate it" | testdriver | covered |
| TR-91 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 4: a disabled item is not activated. | pointer.html: "a disabled branch can be focused and opened but not activated" | testdriver | covered |
| TR-92 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | Step 5: otherwise the item is activated, from anywhere in its row. | pointer.html: "a click anywhere in a row activates its item" | testdriver | covered |
| TR-93 | [#pointer](https://arronei.github.io/HTML-Additions/tree-element/spec/#pointer) | The toggle is at the start of the row. | pointer.html: "in a right-to-left tree the toggle is on the right", "the toggle of a nested branch is after its indentation" | testdriver | covered |
| TR-94 | [#revealing](https://arronei.github.io/HTML-Additions/tree-element/spec/#revealing) | A fragment link opens each closed branch that hides its target, and not the target itself or a branch whose row holds it, and scrolls to it. | revealing.html: "a fragment link to an element in a closed branch opens the branch", "a fragment link to an item opens all the closed branches around it", "a fragment link scrolls to an item in a closed branch", "a fragment link to a closed branch, or into its row, does not open it" | automated | covered |
| TR-95 | [#revealing](https://arronei.github.io/HTML-Additions/tree-element/spec/#revealing) | Only a branch that is in a tree. | revealing.html: "a fragment link doesn't open a stray branch" | automated | covered |
| TR-96 | [#revealing](https://arronei.github.io/HTML-Additions/tree-element/spec/#revealing) | Find-in-page finds the items of a closed branch, and opens the branches around the match. | revealing.html: "items in a closed branch stay findable"; [manual/find-in-page-manual.html](manual/find-in-page-manual.html); native demo | automated + manual | partly: script can't use the find bar |
| TR-97 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | An item is its row and then, for a branch, its group. | rendering.html: "rows stack in tree order"; pseudo-elements.html: "::tree-group is a box around the items of a branch"; reftests/tree-group.html | automated + reftest | covered |
| TR-98 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | `::tree-toggle` is the first child box of the row, of a branch and of a leaf, and authors can change it. | pseudo-elements.html: "the pseudo-elements parse in selectors", "::tree-toggle has the inline size the author gives it", "::tree-toggle can be styled by the state of its branch", "a click on a restyled ::tree-toggle"; reftests/styling-example.html | testdriver + reftest | covered |
| TR-99 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | On a leaf it is empty, and keeps the rows' text aligned. | rendering.html: "each level is indented by 1.25em, and a leaf lines up with a branch"; reftests/default-tree.html | automated + reftest | covered |
| TR-100 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | `::tree-group` holds the boxes of the child items, and is generated only for a branch. | pseudo-elements.html: "::tree-group is a box around the items of a branch", "::tree-group is generated only for a branch"; rendering.html: "::tree-toggle and ::tree-group are supported" | automated | covered |
| TR-101 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | `tree-level()` is an `<integer>` with no arguments: the level of the item, or of the nearest ancestor item in the flat tree, or 0. | rendering.html: "tree-level() gives each item's level, and its row's", "tree-level() in calc(), on the tree, on descendants of a row, and on pseudo-elements", "tree-level() looks through a shadow root" | automated | covered |
| TR-102 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | On a pseudo-element it is the originating element's. | pseudo-elements.html: "tree-level() on ::tree-toggle and ::tree-group is the item's"; rendering.html: "tree-level() in calc(), on the tree, on descendants of a row, and on pseudo-elements" | automated | covered |
| TR-103 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | Expected styles: the elements and rows are blocks; a row has the default cursor and text that can't be selected. | rendering.html: "the tree, its items, and their rows are blocks" | automated | covered |
| TR-104 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | Expected styles: 1.25em of indentation for each level, in a row as wide as the tree. | rendering.html: "rows indent by level", "each level is indented by 1.25em, and a leaf lines up with a branch", "a right-to-left tree is indented from the right"; reftests/default-tree.html | automated + reftest | covered |
| TR-105 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | Expected styles: a closed branch's group is hidden and takes no space. | rendering.html: "only the items of open branches show", "a closed branch, and an open one with no items, is one row high" | automated | covered |
| TR-106 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | Expected styles: the row of a disabled item is GrayText. | rendering.html: "the row of a disabled item is gray" | automated | covered |
| TR-107 | [#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout) | The glyphs of the toggle, or the platform's style, and their direction in right-to-left text. | [manual/rendering-manual.html](manual/rendering-manual.html) steps 1–2; native demo | manual | partly: by eye, because the spec lets a browser choose |
| TR-108 | [#selectors](https://arronei.github.io/HTML-Additions/tree-element/spec/#selectors) | `:open` also matches a branch whose open state is true. | rendering.html: ":open matches open branches", ":open styles a branch as it opens and closes" | automated | covered |
| TR-109 | [#fallback](https://arronei.github.io/HTML-Additions/tree-element/spec/#fallback) | Not normative: `@supports not selector(::tree-toggle)` and `'HTMLTreeElement' in window` tell support. | examples.html: "the fallback styles don't apply where the elements are supported" | automated | covered |
| TR-110 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | The tree has the role `tree`, and its name comes from the author. | accessibility.html: "a tree is a tree, and its items are treeitems", "names from the author, from a row that changes, and of the controls in a row" | testdriver | covered |
| TR-111 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | An item has the role `treeitem`, and is named by its row text. | accessibility.html: "an item is named by its row", "names from the author, from a row that changes, and of the controls in a row" | testdriver | covered |
| TR-112 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | Orientation, level, set size, position, expanded, and disabled, worked out from the nesting each time the tree changes. | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) steps 1–2; native demo | manual | partly: testdriver.js has no way to read them that the runners support |
| TR-113 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | `::tree-group` has the role `group`; the row and the toggle are no objects of their own. | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 3 | manual | partly: they are not elements, so testdriver.js can't ask for their roles |
| TR-114 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | The controls in a row keep their roles. | accessibility.html: "names from the author, from a row that changes, and of the controls in a row" | testdriver | covered |
| TR-115 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | An item exposes expand and collapse as actions. | [manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) step 4 | manual | partly: no web-exposed API |
| TR-116 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | `aria-busy` while loading. | — | — | untestable: nothing in this document loads (ambiguity 9) |
| TR-117 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | Authors' `role` and `aria-*` attributes override these. | accessibility.html: "the author's role and aria-label override the defaults" | testdriver | covered |
| TR-118 | [#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y) | Authors' styles must not be able to take away the focus indicator without replacing it. | [manual/rendering-manual.html](manual/rendering-manual.html) step 4 | manual | partly: by eye; see ambiguity 10 |
| TR-119 | [#changes-to-html](https://arronei.github.io/HTML-Additions/tree-element/spec/#changes-to-html) | The parser needs no change. | idl.html: "the elements parse as unknown elements do" | automated | covered |
| TR-120 | [#security-privacy](https://arronei.github.io/HTML-Additions/tree-element/spec/#security-privacy) | User agents should use the mitigations they have for `details` and `hidden=until-found`. | — | — | untestable: the spec names no particular one |
| TR-121 | [#intro](https://arronei.github.io/HTML-Additions/tree-element/spec/#intro) | Not normative: the spec's examples behave as their text says. | examples.html: "the introduction's example: project files", "the row actions example", "the stray item example", "the example that turns a leaf into a branch", "the beforetoggle example: a branch that needs a sign-in", "the events example", "the open setter example", "the fragment link example", "the styling example", "the navigation example" | testdriver | covered |

## Changes to existing subtests (approved by the owner)

Rows 1 to 5 were approved on 2026-12-23, and row 6 on 2026-12-24. One subtest was renamed (row 6). Three moved to the polyfill's own tests (row 5). Rows 1 to 4 loosen or correct an assertion that a correct browser could fail.

| | Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- | --- |
| 1 | accessibility.html "an item without a label gets a row from the browser" (**loosened**) | The name is exactly "Item". | Any name that isn't empty. | "the user agent provides a row with localized text **such as** "Item"" ([#rows](https://arronei.github.io/HTML-Additions/tree-element/spec/#rows)). A browser in another language, or with another word, is correct. |
| 2 | rendering.html "::tree-toggle and ::tree-group are supported" (**loosened**) | The closed group's computed `display` is `none`. | `display: none` or `content-visibility: hidden`. | "User agents are expected to use these styles, **or ones that look and behave alike**" ([#layout](https://arronei.github.io/HTML-Additions/tree-element/spec/#layout)). `details` does it with `content-visibility` alone. |
| 3 | keyboard.html "typing a letter moves to the next visible item that starts with it" (**loosened**) | Two pauses of 700 ms empty the type-ahead buffer. | Pauses of 2 seconds. | "for a short time, **such as** 500 milliseconds" ([#type-ahead](https://arronei.github.io/HTML-Additions/tree-element/spec/#type-ahead)). A browser that waits a second is correct. |
| 4 | events.html "beforetoggle fires at a branch before the user opens or closes it" (**corrected**) | After the click, the whole log is the `beforetoggle`: no `toggle` yet. | The first entry of the log is the `beforetoggle`. The rest of the subtest, with the whole log, is unchanged. | `toggle` comes a task after the change ([#toggle-event](https://arronei.github.io/HTML-Additions/tree-element/spec/#toggle-event)), so it may be there by the time the click returns to the test. A correct model failed the old assertion when testdriver.js answered 50 ms later. |
| 5 | lazy.html, all 3 (**moved**) | FAIL in a browser that implements the spec. | They are in [polyfill/test.html](../polyfill/test.html), with the same checks. | "None of it is part of this document" ([#alt-lazy](https://arronei.github.io/HTML-Additions/tree-element/spec/#alt-lazy)): only the polyfill has it. |
| 6 | idl.html "tree, branch, and leaf elements can be made with new, and HTMLTreeItemElement can't" | `new HTMLTreeElement()`, `new HTMLBranchElement()` and `new HTMLLeafElement()` make elements. | They throw, and a customized built-in element that extends each interface can be made with `new`. Renamed "customized built-in elements can extend the tree, branch, and leaf interfaces, which can't be constructed directly". | The constructors are `[HTMLConstructor]` ([#the-tree-idl](https://arronei.github.io/HTML-Additions/tree-element/spec/#the-tree-idl)), which [throws a `TypeError`](https://html.spec.whatwg.org/multipage/dom.html#html-element-constructors) when it is called directly, as `new HTMLDivElement()` does. |

The functions `press()` and `chord()` moved from keyboard.html to [resources/tree.js](resources/tree.js), unchanged, so that the new
files can use them.

## Polyfill results

40 expected failures. **Limit of script**: no script can do it, short of fetching and parsing the page's style sheets as text,
since the browser drops selectors and functions it doesn't know. **Polyfill gap**: a script could, and this one doesn't.
**Polyfill bug**: the polyfill does something wrong. The numbers are the differences in the
[polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Label | Subtests | Why |
| --- | --- | --- |
| limit of script (19) | events.html "the events of a click are trusted" | Script can't fire a trusted event (7). |
| | rendering.html, the 3 "tree-level() …" | Script can't add a CSS function (1). |
| | pseudo-elements.html, all 8; rendering.html "::tree-toggle and ::tree-group are supported"; examples.html "the styling example"; reftests/default-tree.html, stray-items.html, styling-example.html, tree-group.html | Script can't add a pseudo-element (3). stray-items.html would also fail on the gap in 13. |
| | examples.html "the fallback styles don't apply where the elements are supported" | Script could take the `@supports not selector(::tree-toggle)` rule out, but the subtest also asks `CSS.supports()`, and the only way to pass is to claim a pseudo-element that isn't there (3). |
| polyfill gap (16) | rendering.html ":open matches open branches", ":open styles a branch as it opens and closes" | A browser that knows `:open` keeps rules with it, so a script could rewrite them, and wrap `matches()` and `querySelectorAll()` (2). |
| | idl.html "the four interfaces, and what each inherits from", "customized built-in elements can extend the tree, branch, and leaf interfaces, which can't be constructed directly", "each member is on the interface that the IDL puts it on", "the attributes and methods are Web IDL members, readonly where the IDL says so", "items is an HTMLCollection that holds only child branches and leaves", "setting open and disabled runs custom element reactions" | The interfaces are stand-ins on `HTMLUnknownElement` (11). |
| | rows.html "a row has no labeled control", "only an item's first label child is its row", "the row need not be the item's first child"; stray.html "an item becomes stray, and stops being stray, when it moves" | `label.control` and `control.labels` aren't overridden (14). |
| | accessibility.html "a row does not name the controls in it" | The row is still the control's label (14). |
| | rows.html "the row and the toggles that the user agent makes are not in the document" | They are elements in the page, not in a shadow tree (4). |
| | stray.html "a stray branch shows all of its content" | An item with no `tree` above it stays inline (13). |
| | events.html "the content attribute added and removed again in one task fires one toggle" | A mutation observer's record of both changes isn't looked at (6). |
| polyfill bug (5) | idl.html "expandAll() and collapseAll() change exactly the tree's items" | `expandAll()` also overwrites the value of an `open` that is there (15). |
| | accessibility.html "the author's role and aria-label override the defaults" | The author's `role` is overwritten, and an `aria-label` loses to the polyfill's `aria-labelledby` (15). |
| | keyboard.html "the CSS direction property doesn't swap the arrow keys" | The computed `direction` is read, not the directionality (15). |
| | keyboard.html "a key event that script dispatches does nothing" | `isTrusted` isn't checked (7). |
| | revealing.html "a fragment link doesn't open a stray branch" | It isn't checked that the branch is in a tree (15). |

## Mutation check

Besides these, the independent review ran 16 more, all caught.

61 wrong implementations, each a copy changed in one plausible way and run in a scratch folder. Every one fails at least one
subtest that its original passes. 58 change the reference model described below; those marked † change the polyfill.

| Wrong implementation | Caught by |
| --- | --- |
| `toggle` bubbles | events.html: "toggle and beforetoggle don't bubble to the branches and tree around a branch", and 1 more |
| `beforetoggle` bubbles | events.html: "toggle and beforetoggle don't bubble to the branches and tree around a branch", and 1 more |
| The `open` setter is a plain reflection (the spec before 2026-12-22) | events.html: "the open IDL attribute fires a cancelable beforetoggle, like the user's actions", and 2 more |
| The `open` setter toggles whatever the value | events.html: "the open IDL attribute fires a cancelable beforetoggle, like the user's actions", and 1 more |
| `expandAll()` and `collapseAll()` fire `beforetoggle` | events.html: "changes to the open content attribute, expandAll(), collapseAll(), and leaves fire no beforetoggle", and 1 more |
| No second look after beforetoggle | events.html: "a beforetoggle listener can open or close the branch itself" |
| `toggle` fires synchronously | events.html: "toggle fires at a branch a task after it opens or closes", and 4 more |
| `toggle` events are not coalesced | events.html: "toggle events are coalesced, and a leaf fires none", and 3 more |
| A branch inserted open fires no toggle | events.html: "a branch that is inserted open fires toggle" |
| Activating a branch follows its link and also toggles it | events.html: "activating an item follows the first link in its row, and leaves a branch closed" |
| The last link in the row is followed | events.html: "activating an item follows the first link in its row, and leaves a branch closed" |
| The first `a` element is followed, with or without href | events.html: "activating an item follows the first link in its row, and leaves a branch closed" |
| Disabled applies to the items inside | events.html: "disabled doesn't apply to the items in a branch" |
| A disabled branch can not be opened by the user | pointer.html: "the toggle opens a disabled branch, and one whose row has a link" |
| A disabled item fires activate | events.html: "a disabled item can be focused but not activated", and 5 more |
| A disabled item is skipped by the arrow keys | keyboard.html: "the keys on a disabled branch" |
| The arrow keys follow the CSS direction | keyboard.html: "the CSS direction property doesn't swap the arrow keys" |
| The arrow keys follow the dir attribute of the tree alone | keyboard.html: "the arrow keys follow the directionality that the tree inherits" |
| Movement wraps | keyboard.html: "Up, Down, Home, and End move between the visible items", and 1 more |
| `*` opens the whole tree | keyboard.html: "* opens every branch at the focused item's level", and 1 more |
| `*` opens only from a branch | keyboard.html: "* from a leaf, on disabled branches, and on open ones" |
| One typed letter starts at the focused item | type-ahead.html: "the same letter after a pause steps through the items that start with it" |
| More letters start after the focused item | type-ahead.html: "several letters typed quickly narrow to the item that starts with all of them", and 1 more |
| Type-ahead keeps only the last letter | type-ahead.html: "several letters typed quickly narrow to the item that starts with all of them", and 2 more |
| One type-ahead buffer for the document | type-ahead.html: "the focused item is kept while it still matches", and 12 more |
| Type-ahead minds the case | type-ahead.html: "type-ahead ignores case", and 1 more |
| Type-ahead matches anywhere in the row | keyboard.html: "typing a letter moves to the next visible item that starts with it", and 2 more |
| Type-ahead looks in closed branches | type-ahead.html: "type-ahead looks at the visible items, disabled or not" |
| Type-ahead takes Control and Alt | type-ahead.html: "Control with a letter is not type-ahead", and 1 more |
| Only letters are type-ahead | type-ahead.html: "typing "." moves to an item that starts with it", and 1 more |
| Controls of every row are tab stops | examples.html: "the introduction's example: project files", and 2 more |
| Only the first control of the active row is a tab stop | examples.html: "the row actions example", and 5 more |
| A click on a control does not change the active item | pointer.html: "clicking a control in a row is left to the control", and 7 more |
| A click on a control activates the item too | keyboard.html: "keys pressed in a control in a row are left to the control", and 7 more |
| The tree always starts at its first item | events.html: "a disabled item can be focused but not activated", and 60 more |
| Closing a branch makes the first item active | focus.html: "the active item when the branches around the last focused item close" |
| Closing a branch does not move focus | focus.html: "closing a branch around the focused item with the open IDL attribute moves focus", and 3 more |
| The last focused item is replaced when its branch closes | focus.html: "the active item when the branches around the last focused item close" |
| A row keeps its labeled control | accessibility.html: "a row does not name the controls in it", and 5 more |
| Every label in an item loses its control | rows.html: "only an item's first label child is its row", and 2 more |
| An item in a leaf is part of the tree | idl.html: "level and parentItem come from the nesting, and nothing nests in a leaf", and 9 more |
| An item in a leaf is hidden | examples.html: "the stray item example", and 6 more |
| A stray branch hides its items | stray.html: "a stray branch shows all of its content", and 3 more |
| An empty branch does not open | examples.html: "the introduction's example: project files", and 7 more |
| A fragment link asks beforetoggle | revealing.html: "a fragment link fires toggle but no beforetoggle at the branches it opens" |
| `tree-level()` counts from 0 | examples.html: "the styling example", and 5 more |
| A leaf has no toggle box | pseudo-elements.html: "::tree-toggle has the inline size the author gives it", and 7 more |
| The indentation is on the item, not in the row | examples.html: "the fallback styles don't apply where the elements are supported", and 10 more |
| The toggle is on the left in right-to-left text | pointer.html: "in a right-to-left tree the toggle is on the right" |
| A click on the toggle also activates | pointer.html: "clicking a branch's toggle opens it without activating it", and 6 more |
| A click on a leaf toggle activates it | pseudo-elements.html: "a click on a leaf's ::tree-toggle does not activate it" |
| The focus ring is around the item | rendering.html: "the focus indicator is around the row" |
| `:open` matches a leaf | rendering.html: ":open matches open branches" |
| An item without a label has no row | accessibility.html: "an item without a label gets a row from the browser", and 2 more |
| Keys that script dispatches work | keyboard.html: "a key event that script dispatches does nothing" |
| Focus from script does not make an item active | events.html: "beforetoggle fires at a branch before the user opens or closes it", and 22 more |
| `collapseAll()` leaves a leaf alone | idl.html: "expandAll() and collapseAll() change exactly the tree's items" |
| Disabled rows gray the rows inside too | rendering.html: "the row of a disabled item is gray" |
| The right arrow on an open branch goes to the next visible item † | keyboard.html: "the arrow keys where there is nowhere to go" |
| The `open` setter ignores a canceled `beforetoggle` † | events.html: "canceling beforetoggle keeps a branch as it was", and 4 more |
| `beforetoggle` after the change † | events.html: "beforetoggle fires at a branch before the user opens or closes it", and 4 more |

## What was run against what

- **The polyfill** passes 133 of the 173.
- **A reference model**, a scratch script, passed 168 of the 172 there were before the spec changes of 2026-12-23, so
  it hasn't run the 4 subtests added with them.

  It swaps `tree`, `branch`, and `leaf` for custom elements with shadow trees, whose parts play `::tree-toggle` and
  `::tree-group`, and rewrites the tests' selectors and `tree-level()` to match.

  So it proves that the assertions agree with each other and with one reading of the spec, not that a browser's own
  pseudo-elements pass them. The 4 it didn't pass are the next one and the 3 that moved to the polyfill's tests.
- **Never seen to pass anywhere**: events.html "the events of a click are trusted". The independent review
  checked it apart from the flag: with `event.isTrusted` replaced by a constant, the model passes the rest of it, and Chrome's own `toggle` events are trusted.
- The model also passes the same 168 in an 800 by 600 viewport, the size of Chromium's web test runner, with `toggle` tasks that run at
  once, and with testdriver.js answering 50 ms later.
- The runs were in headless Chrome 158 on Linux. Chromium's own web test runner wasn't used.
- **No person has done the manual pages.** On stock they fail at once with their buttons disabled, and with the model the buttons are enabled.

## Ambiguities

The spec wasn't changed. These are for its owner. First, places where the spec contradicted itself. The owner decided 3 and 5 or the spec's own rules did, and the spec was changed on 2026-12-23, except for 10:

1. **Settled: no double-click.** The note in #branches no longer lists one.
2. **Settled: a click on a row** activates the item, which toggles a branch without a link (#pointer). The note in #rows that said otherwise is gone.
3. **Settled: pressing one letter again and again** steps through the items that start with it, however fast. The algorithm now does what its note said.
4. **Settled: seven rows** in #example-intro.
5. **Settled: `*` fires `beforetoggle`** at each branch it opens, so a page can refuse one (owner's decision).
6. **Settled: what a fragment link opens.** The branches around the target, and neither the target itself nor a branch whose row holds it. Whether `beforematch` fires isn't said. Not tested.
7. **Settled: the style sheet and stray items.** Its rules are for items in a tree only.
8. **Settled: the closed group** is hidden with `content-visibility` alone, as in `details`. Whether an author's padding on a closed `::tree-group` takes up space isn't tested.
9. **Settled: no `aria-busy`.** Nothing in this document loads.
10. **The focus indicator.** "User agents must make sure that authors' styles can't take away the focus indicator" ([#a11y](https://arronei.github.io/HTML-Additions/tree-element/spec/#a11y)), but the style sheet draws it with an
    ordinary `outline: auto`, which `outline: none` overrides. Only a manual step checks it.
11. **Settled: the row** is the item's first child `label` (#changes-to-html agrees with #rows now). For a row written after child items, #layout still says both "in this order" and "in its own place"; where such a row is drawn isn't tested.

Then, what the spec leaves open. None of it is tested, except where the entry says so:

12. **Stray items and script.** Their `:open`, `tree-level()`, and `parentItem`, and whether the `open` IDL attribute works on one that "can't be opened".
13. **A leaf's empty toggle.** It has no height by default, so can it be clicked at all? The test gives it content.
14. **Other content in a branch**, such as a `div`, text, or a second `label`: is it rendered, and in the group or beside it?
15. **Focus on a row's control.** What happens when its item is hidden, and which item is active when script focuses a control in another row?
16. **Moving an open branch.** Does being inserted again fire `toggle` again?
17. **Events around the click and the keys.** Whether canceling `keydown` or `click` stops the browser's action, whether `click()` on a row activates, whether a
    `click` fires at the link an activation follows, and whether a click on a disabled button in a row counts as one on the row.
18. **White space after the toggle.** The toggle is an inline-block, so text that starts on a new line in the `label` gets a space before it. In the
    introduction's example "Tree.js" sits a little to the right of "Tabs.js".
19. **Settled: lazy.html** moved to the polyfill's own tests.
20. **Settled: `*` never puts `open` on a leaf.**
21. **Settled: the Command key** isn't mentioned any more.
22. **Settled: Tab and disabled items.** Tab doesn't enter the tree at a disabled item while another visible item isn't disabled (the "stop item" in #focus). The arrow keys still
    reach it (owner's decision, 2026-12-23).
