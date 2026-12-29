# Toasts: requirements and tests

Every testable requirement in the [Toasts spec](https://arronei.github.io/HTML-Additions/toasts/spec/), section by
section, with the subtests that check it. It covers explicit "must" statements and the requirements that the spec
states as plain declaratives: definitions, algorithm steps, timing, placement, and the accessibility mapping.

Rows marked "Derived from HTML" follow from the definition of a toast and the HTML Standard. The introduction, the
table under the default style sheet, "For later", and "Alternate proposals" are not normative and have no rows, except where a
normative section relies on an example.

[Changes to HTML](https://arronei.github.io/HTML-Additions/toasts/spec/#changes-to-html) has none of its own: what it
says is in the rows of the sections that it carries out. The open issues have none either: the tests check what the
normative text says today, and a row that an open issue could change says so.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse, touch, and keyboard input, or accessibility queries)
- **reftest**
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 125 requirements.

- **106 covered**
- **0 proxy**
- **15 partly** (announcements, the browser's key, the user's setting, past toasts, and leaving the window need a
  person)
- **0 gaps**
- **4 untestable** (advice to authors, and rules with nothing to observe)

Before this work there were 21 subtests, none of which passed in a browser without the feature. Now there are 147: 145 in eleven testharness.js files and 2
reftests. Still none passes without the feature.

Subtest names are quoted exactly.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TO-1 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | `toast` is a keyword of the `popover` enumerated attribute, for the Toast state. As every keyword, it is matched ASCII case-insensitively, and only as a whole. | showing.html: "popover reflects the toast keyword", "the toast keyword joins the others, which keep their states" | automated | covered |
| TO-2 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | The `popover` IDL attribute, limited to only known values, returns "toast" in this state and sets the attribute to what it is given. The other states return what they did, and an unknown value is `manual`. | showing.html: "popover reflects the toast keyword", "the toast keyword joins the others, which keep their states" | automated | covered |
| TO-3 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | Any HTML element can be a toast, also a `dialog`, an `output`, and a custom element. | showing.html: "any HTML element can be a toast" | automated | covered |
| TO-4 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | A toast's text is what of it is exposed to assistive technologies, with the text alternatives of images and the text of links, and without its buttons, form controls, and popovers and dialogs inside it. Seen from what starts the clock again. | clock.html: "a change of text starts the clock again", "a change of an image's text alternative starts the clock again", "showing text that was hidden starts the clock again", "a change of a button's label or of hidden text doesn't start the clock again", "opening a popover inside a toast doesn't start the clock again" | automated | covered |
| TO-5 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | Showing a toast hides no other popover: auto, nested auto, hint, manual, or toast. (#toast-list: "The steps for Auto popovers … don't run".) | showing.html: "toasts and other popovers don't hide each other"; popovers.html: "toasts, nested auto popovers, and hint popovers leave each other open", "a toast inside an auto popover" | automated, testdriver | covered |
| TO-6 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | Showing another popover hides no toast, also when it is inside the toast. Derived from HTML: neither does opening or closing a dialog. | showing.html: "toasts and other popovers don't hide each other"; popovers.html: "toasts, nested auto popovers, and hint popovers leave each other open", "an auto popover inside a toast", "opening and closing a dialog leaves a toast open" | automated, testdriver | covered |
| TO-7 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | A toast isn't light dismissed: a click elsewhere leaves it. | showing.html: "a toast isn't light dismissed"; popovers.html: "a click in a toast light dismisses an auto popover, and no click dismisses the toast"; modal.html: "no click in a toast light dismisses a dialog, and one outside does" | testdriver | covered |
| TO-8 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | Authoring: a toast's contents "should be a short text, with at most a couple of buttons or links", and no form fields. | — | — | untestable: advice to authors |
| TO-9 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | Derived from HTML and #intro, "Everything else about popovers still works": the methods, their exceptions and return values, and that no popover can be shown while another is. | showing.html: "the popover methods work on a toast as on other popovers" | automated | covered |
| TO-10 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | The same for `popovertarget` and the `show-popover`, `hide-popover`, and `toggle-popover` commands, with the button as the `source` of the events. | showing.html: "buttons show, hide, and toggle a toast, and are the source of its events", "showing a toast never moves focus", "a toast fires beforetoggle and toggle, and a button can hide it" | testdriver | covered |
| TO-11 | [#the-toast-state](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toast-state) | The same for `beforetoggle` and `toggle`, and for canceling the first one when the toast is being shown. | showing.html: "a toast fires beforetoggle and toggle, and a button can hide it", "the popover methods work on a toast as on other popovers" | automated, testdriver | covered |
| TO-12 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | Each document has a toast list of its own, so a page and a frame in it have separate stacks, queues, and clocks. | stack.html: "a page and a frame in it have separate stacks"; clock.html: "a mouse that rests where toasts appear holds them, in its document only" | automated, testdriver | covered |
| TO-13 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | The list is in the order in which the toasts were shown, and one that is shown again is appended again. | stack.html: "toasts that don't fit wait for room, in order", "a toast that is shown again is the last in the list" | automated | covered |
| TO-14 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | The popover focusing steps don't run: "Showing a toast must not move focus", with `autofocus` on it or in it, by any way of showing it, and also when it is a `dialog` element, which has focusing steps of its own. | showing.html: "showing a toast never moves focus", "no way to show a toast moves focus, also when the toast is a dialog element" | automated, testdriver | covered |
| TO-15 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | The element that showed the toast isn't remembered as its trigger, so the toast keeps its own place in the focus order. The events still have it as their `source`. | keyboard.html: "Tab reaches a toast's controls at its place in the document, also when a button showed it"; showing.html: "buttons show, hide, and toggle a toast, and are the source of its events" | testdriver | covered |
| TO-16 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | Derived from DOM: the toast list is that of the node document, so a toast in a shadow tree is in the page's stack, and buttons and changes of its attribute there work as elsewhere. | showing.html: "a toast in a shadow tree", "buttons and attribute changes work for a toast in a shadow tree" | automated, testdriver | covered |
| TO-17 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | A toast is waiting when its state becomes showing. | stack.html: "a toast is displayed by the next rendering update, not by showPopover()" | automated | covered |
| TO-18 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | A toast that stops showing "for any reason" leaves the list, whether it was displayed or waiting. | stack.html: "a toast that goes in any way makes room for the next", "a waiting toast has fired its events, isn't rendered, and can be hidden"; showing.html: "removing a toast from the document hides it, without events" | automated | covered |
| TO-19 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | Removing it from the document is one such reason. Derived from HTML: no events fire then. | showing.html: "removing a toast from the document hides it, without events"; stack.html: "a toast that goes in any way makes room for the next" | automated | covered |
| TO-20 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | A change of the `popover` attribute to another state is one too. Derived from HTML: with events, from and to the Toast state, and not when only the spelling changes. | showing.html: "changing the attribute to another state hides the toast", "a change of state hides a toast with its events, and another spelling of the keyword doesn't" | automated | covered |
| TO-21 | [#toast-list](https://arronei.github.io/HTML-Additions/toasts/spec/#toast-list) | Derived from DOM and HTML: `moveBefore()` keeps a popover showing, so the toast keeps its place in the list and the stack. | stack.html: "a toast that is moved with moveBefore() keeps its place" | automated | covered |
| TO-22 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | Waiting toasts are displayed "As part of update the rendering", not by `showPopover()`: after the animation frame callbacks, and just before layout is updated for resize observers (#changes-to-html). | stack.html: "a toast is displayed by the next rendering update, not by showPopover()", "a toast is displayed after the animation frame callbacks of a rendering update" | automated | covered |
| TO-23 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | If no toast is displayed, the first one is, even if it doesn't fit. | stack.html: "a toast alone never waits" | automated | covered |
| TO-24 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | Otherwise a toast is displayed only if it fits in the viewport with the displayed ones, without covering them, with the user agent's own space between toasts and at the edge. | stack.html: "toasts that don't fit wait for room, in order", "toasts of any size and direction form one stack that stays at the edge of the viewport", "toasts with controls leave one place free" | automated | covered |
| TO-25 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A toast that has controls also needs room after it for a toast with one line of text. | stack.html: "a toast with controls needs room for one more line of text", "toasts with controls leave one place free" | automated | covered (open issue; tested as written) |
| TO-26 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | That line of text is one in the user agent's default style for a toast, at the root element's font size, whatever the toast's own style. | stack.html: "the line of text that a toast with controls leaves room for has the root element's font size", "a toast with controls needs room for one more line of text" | automated | covered |
| TO-27 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | If a toast can't be displayed, the ones after it wait too, also smaller ones. | stack.html: "every toast waits for one without controls that was shown before it", "toasts that don't fit wait for room, in order" | automated | covered |
| TO-28 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | Except that a toast without controls doesn't wait for one that has controls. So each kind appears in the order it was shown. | stack.html: "a toast without controls passes waiting toasts with controls, and the last one displayed is nearest the edge", "toasts with controls leave one place free" | automated | covered (open issue; tested as written) |
| TO-29 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | The rule is applied at every rendering update: when a toast goes, when the viewport grows, and when a waiting toast changes. | stack.html: "a waiting toast is displayed when the viewport grows", "a waiting toast that loses its controls doesn't wait for others with controls", "a toast that goes in any way makes room for the next" | automated | covered |
| TO-30 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A toast that is displayed stays displayed even if it no longer fits. | stack.html: "a waiting toast is displayed when the viewport grows" | automated | covered |
| TO-31 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A waiting toast is not rendered. It matches `:popover-open` and its events have fired. | stack.html: "a waiting toast has fired its events, isn't rendered, and can be hidden", "toasts that don't fit wait for room, in order" | automated | covered |
| TO-32 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | Nor is its `::backdrop`, although the toast is in the top layer. | reftests/waiting-backdrop.html: "looks like above-dialog-ref.html" | reftest | covered |
| TO-33 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | Hiding a waiting toast works, and the user never sees it. | stack.html: "a waiting toast has fired its events, isn't rendered, and can be hidden", "toasts that don't fit wait for room, in order" | automated | covered |
| TO-34 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A waiting toast's time hasn't started. | clock.html: "the clock of a waiting toast starts when it is displayed" | automated | covered |
| TO-35 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A toast in a part of the page that isn't rendered, such as a closed `details` element, is displayed and times out like any other. | clock.html: "a toast in a closed details element times out" | automated | covered |
| TO-36 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | A waiting toast is not announced. | manual/assistive-technology-manual.html step 5 | manual | partly: no WebDriver command reads announcements |
| TO-37 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | The displayed toasts form one stack at an edge of the viewport, of any size and direction, that doesn't scroll with the page. | stack.html: "toasts of any size and direction form one stack that stays at the edge of the viewport", "toasts form one stack, newest nearest the edge" | automated | covered |
| TO-38 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | By default the stack is at the block-end, inline-end corner of the viewport, by the principal writing mode of the document, which is that of the `body` element if it differs from that of the root (css-writing-modes). | stack.html: "toasts form one stack, newest nearest the edge", "the corner in a page with dir="ltr"", "the corner in a page with dir="rtl"", "the corner in a page with style="writing-mode: vertical-rl"", "the corner in a page with style="writing-mode: vertical-lr"", "the corner in a page with style="writing-mode: vertical-lr; direction: rtl"", "the corner in a page whose body has style="direction: rtl"", "the corner in a page whose body has style="writing-mode: vertical-rl"" | automated | covered |
| TO-39 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | The writing mode and the direction of a toast itself don't matter for that. | stack.html: "the writing mode of a toast doesn't change where the stack is", "toasts of any size and direction form one stack that stays at the edge of the viewport" | automated | covered |
| TO-40 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | The toast that was displayed last, not the one shown last, is nearest the edge. | stack.html: "a toast without controls passes waiting toasts with controls, and the last one displayed is nearest the edge", "toasts form one stack, newest nearest the edge" | automated | covered |
| TO-41 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | When a toast goes, the ones beyond it close the gap. | stack.html: "toasts form one stack, newest nearest the edge" | automated | covered |
| TO-42 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | Displayed toasts are painted above everything else in the top layer: modal dialogs, their backdrops, and popovers that were shown after them. | reftests/above-dialog.html: "looks like above-dialog-ref.html"; stack.html: "toasts are above popovers and dialogs that are shown later, whatever they cover"; modal.html: "toasts are above a modal dialog and can be used" | reftest, automated | covered |
| TO-43 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | The same above a fullscreen element. | stack.html: "a toast is above an element that goes fullscreen" | testdriver | covered (open issue; tested as written) |
| TO-44 | [#placement](https://arronei.github.io/HTML-Additions/toasts/spec/#placement) | The exception: a popover, dialog, or fullscreen element that is a shadow-including descendant of a toast, and isn't a toast itself, is painted above the toasts, also above ones that are displayed after it. | stack.html: "a menu inside a toast is above the toasts", "a modal dialog inside a toast is above the toasts", "a fullscreen element inside a toast is above the toasts" | testdriver, automated | covered |
| TO-114 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | `::toasts` is generated on the document element, and on any other element it matches nothing. | toasts-box.html: "a page can move the stack to another edge", "::toasts on another element matches nothing" | automated | covered |
| TO-115 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | It inherits from the document element, and follows changes there. | toasts-box.html: "::toasts inherits from the document element" | automated | covered |
| TO-116 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | Its `writing-mode` and `direction` are those of the principal writing mode, which can come from `body`. | stack.html: "the corner in a page whose body has style="direction: rtl"", "the corner in a page whose body has style="writing-mode: vertical-rl"" | automated | covered |
| TO-117 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | The boxes of displayed toasts are children of the `::toasts` box, which is their containing block, in the order in which they were displayed. | toasts-box.html: "::toasts is the containing block of the toasts", "a page can move the stack to another edge", "a page can center the stack", "a toast in a size container is in ::toasts" | automated | covered |
| TO-118 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | The toasts don't move in the document, and inherit from their parent element, not from `::toasts`. | toasts-box.html: "toasts inherit from their parent element, not from ::toasts" | automated | covered |
| TO-119 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | `position` of a displayed toast computes to `relative`, its insets to `auto`, and `float` to `none`, so its own placement doesn't take it out of the stack. | toasts-box.html: "a displayed toast is in flow in ::toasts, whatever its own position" | automated | covered |
| TO-120 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | Its `display` value is blockified, and `contents` is treated as `block`. | toasts-box.html: "the display value of a displayed toast is blockified" | automated | covered |
| TO-121 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | A toast that isn't showing any more, but is still rendered because `overlay` is in transition, keeps its place until that ends, and `::toasts` stays until then too. | toasts-box.html: "a toast that fades out keeps its place until its transition ends", "::toasts stays until the last toast has faded out", "a toast with a transition for overlay alone goes at once" | automated | covered |
| TO-122 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | All properties apply to `::toasts`, also when its style changes while toasts are displayed. | toasts-box.html: "the space around and between toasts is that of ::toasts", "a change of the style of ::toasts moves the displayed toasts" | automated | covered |
| TO-123 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | With `display: none` on `::toasts`, no toast is rendered, and toasts are displayed all the same. | toasts-box.html: "display: none on ::toasts hides the toasts" | automated | covered (that hidden toasts are still announced and time out isn't checked) |
| TO-124 | [#waiting](https://arronei.github.io/HTML-Additions/toasts/spec/#waiting) | What fits is the viewport less the insets, margin, border, and padding of `::toasts`, with its `row-gap` between the toasts. | toasts-box.html: "the insets of ::toasts count for what fits", "the gap of ::toasts counts for what fits" | automated | covered for the insets and the gap |
| TO-125 | [#default-style-sheet](https://arronei.github.io/HTML-Additions/toasts/spec/#default-style-sheet) | The rules of the default style sheet: the corner, 1em from the edges, .5em between toasts, and no pointer events on the box itself. | toasts-box.html: "the default style of ::toasts", "the empty parts of ::toasts let clicks through" | automated | covered |
| TO-126 | [#the-toasts-pseudo-element](https://arronei.github.io/HTML-Additions/toasts/spec/#the-toasts-pseudo-element) | A displayed toast forms a stacking context, and text decorations of its ancestors don't propagate to it. | toasts-box.html: "each displayed toast is a stacking context" | automated | covered for the stacking context |
| TO-45 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | While a modal dialog blocks the document, displayed toasts aren't inert because of it: they can be pointed at and focused, shown before or after the dialog, and with a dialog over a dialog. | modal.html: "toasts are above a modal dialog and can be used", "only toasts escape a modal dialog, also with a dialog over a dialog" | automated, testdriver | covered (open issue; tested as written) |
| TO-46 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | The same is true while an element is fullscreen: a displayed toast isn't inert because of it, so what is in it can be focused and pressed. | stack.html: "a toast can be used while an element is fullscreen" | testdriver | covered (open issue; tested as written) |
| TO-47 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | They "can be read": what is in them is exposed to assistive technologies. | accessibility.html: "a modal dialog doesn't hide what is in a toast from assistive technologies" | testdriver | covered |
| TO-48 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | Only toasts are exempt: the rest of the page, and a dialog under the top one, stay inert. | modal.html: "only toasts escape a modal dialog, also with a dialog over a dialog" | automated | covered |
| TO-49 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | This doesn't change the document: a toast stays where the author put it, and a dialog that opens or closes fires no events at it. | modal.html: "a dialog doesn't change where a toast is in the document", "a dialog that opens and closes doesn't disturb a toast" | automated | covered |
| TO-50 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | A click in a toast must not light dismiss a dialog with `closedby=any`: modal or not, on the text or a button, whichever was shown first. | modal.html: "using a toast doesn't light dismiss a dialog", "no click in a toast light dismisses a dialog, and one outside does" | testdriver | covered |
| TO-51 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | "Neither is a press that begins or ends in a toast": the mouse can be pressed in a toast and let go outside the dialog, or the reverse. | modal.html: "a press that begins or ends in a toast doesn't light dismiss a dialog opened with showModal()", "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()" | testdriver | covered |
| TO-52 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | A dialog that is itself inside a toast is light dismissed as usual. | modal.html: "a dialog inside a toast is light dismissed as usual" | testdriver | covered for a click on its backdrop; a click in the toast beside it isn't tested |
| TO-53 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | A click in a toast dismisses an open auto popover, as a click anywhere else does, also one in a modal dialog, "unless the toast is inside that popover". | popovers.html: "a click in a toast light dismisses an auto popover, and no click dismisses the toast", "a toast inside an auto popover", "an auto popover inside a toast"; modal.html: "a click in a toast dismisses an auto popover in a dialog, and not the dialog" | testdriver | covered |
| TO-54 | [#modal](https://arronei.github.io/HTML-Additions/toasts/spec/#modal) | A toast that an `inert` attribute makes inert, on it, on an ancestor, or on a part of it, is still inert, with a modal dialog open and without. | modal.html: "the inert attribute applies to toasts", "the inert attribute applies to toasts over a modal dialog", "only toasts escape a modal dialog, also with a dialog over a dialog" | automated | covered |
| TO-55 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | A toast must be announced as a status message when it becomes displayed: its text, without its buttons and form controls, and with the text of links. It moves neither focus nor the reading position. | manual/assistive-technology-manual.html steps 1, 2, and 7; native demo | manual | partly: no WebDriver command reads announcements. That the focus stays is TO-14 |
| TO-56 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | When the toast has controls, a phrase in the user's language follows that says so. | manual/assistive-technology-manual.html step 2; native demo | manual | partly, as the row above |
| TO-57 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | It must be announced again when its text changes in more than its digits while it is displayed, and not when only the digits change. | manual/assistive-technology-manual.html steps 4 and 10 | manual | partly, as the row above |
| TO-58 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | It waits for what is being said to finish. With the role `alert` it is announced at once. | manual/assistive-technology-manual.html steps 1 and 3; native demo | manual | partly, as the row above (open issue) |
| TO-59 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | That announcement is the only one: the toast must not also be exposed as a live region because of its role. | manual/assistive-technology-manual.html step 8 | manual | partly, as the row above |
| TO-60 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | A toast that is inert, or that `aria-hidden` hides from assistive technologies, isn't announced. | manual/assistive-technology-manual.html step 9 | manual | partly, as the row above |
| TO-61 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | An element that is a toast and would otherwise have the role `generic` or no role has the role `status`. | showing.html: "a toast's default role is status"; accessibility.html: "an element with no role of its own is a status when it is a toast" | testdriver | covered (open issue; tested as written) |
| TO-62 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | That includes a toast with `role="none"`, `presentation`, or `generic`. | accessibility.html: "a toast with role="none", presentation, or generic is a status" | testdriver | covered |
| TO-63 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | "where other popovers get `group`": the default role goes by the state, and follows it. | accessibility.html: "the default role is only for the toast state" | testdriver | covered |
| TO-64 | [#announcing](https://arronei.github.io/HTML-Additions/toasts/spec/#announcing) | Any other role, the element's own or from the `role` attribute, is kept. | accessibility.html: "a toast keeps a role of its own"; showing.html: "a toast's default role is status" | testdriver | covered |
| TO-65 | [#display-time](https://arronei.github.io/HTML-Additions/toasts/spec/#display-time) | The time must be long enough for a slow reader to notice the toast and read all of its text. | clock.html: "a toast in a frame times out, with its events"; controls.html: "every toast goes away by itself, also one with a control" | automated | partly: the spec gives no number. The tests ask only that every toast is still there after 2 seconds; the native demo asks a person |
| TO-66 | [#display-time](https://arronei.github.io/HTML-Additions/toasts/spec/#display-time) | A longer text gets a longer time. | time.html: "a longer text stays longer" | automated | covered |
| TO-67 | [#display-time](https://arronei.github.io/HTML-Additions/toasts/spec/#display-time) | Every toast has a display time: with or without controls, with any role, and in a frame, each goes away by itself. | controls.html: "every toast goes away by itself, also one with a control"; clock.html: "a toast in a frame times out, with its events" | automated | covered (as long as the user hasn't chosen to have none: see [Time](#how-long-the-tests-take)) |
| TO-68 | [#display-time](https://arronei.github.io/HTML-Additions/toasts/spec/#display-time) | It "should be longer still for a toast that has controls". | controls.optional.html: "a toast with controls stays longer than one with the same text and none" | automated | covered (a "should", so in an optional file) |
| TO-69 | [#display-time](https://arronei.github.io/HTML-Additions/toasts/spec/#display-time) | The time must follow the user's setting, and the user must be able to make it longer, "including as long as they like". | manual/browser-interface-manual.html step 4; native demo | manual | partly: no WebDriver command changes the setting |
| TO-70 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | Any displayed toast of the document that a pointing device is over holds them all, also when it appears under a pointer that rests. | time.html: "focus or the pointer in one toast holds them all"; clock.html: "a mouse that rests where toasts appear holds them, in its document only" | testdriver | covered |
| TO-71 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | So does pointing at a shadow-including descendant of a toast, wherever that is drawn, such as a menu. | clock.html: "pointing at a menu inside a toast holds the toasts, wherever the menu is" | testdriver | covered |
| TO-72 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | So does one that a finger is touching, and only while it is. | clock.html: "touching a toast holds them all until the finger is lifted, and then the clocks start again" | testdriver | covered |
| TO-73 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | So does one that has the focus in it, or is focused itself, for as long as the focus is there. | time.html: "focus or the pointer in one toast holds them all"; clock.html: "when the focus leaves the toasts, their clocks start again from the beginning", "focus holds toasts for as long as it lasts" | automated | covered |
| TO-74 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | A toast is held while an assistive technology is reading it or has its announcement still to say, "as far as the user agent can tell". | manual/assistive-technology-manual.html step 6 | manual | partly, as TO-55 |
| TO-75 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | Toasts are held while the document is hidden, or its top-level traversable doesn't have user attention. Typing in the browser's own address bar doesn't hold them. | manual/browser-interface-manual.html steps 3 and 6; native demo | manual | partly: the repository's runner can't hide or leave the window, or type in the address bar |
| TO-76 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | A frame that doesn't have the focus, in a window that has it, doesn't hold its toasts. | clock.html: "a toast in a frame times out, with its events" | automated | covered |
| TO-77 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | The clock starts when the toast becomes displayed. | clock.html: "the clock of a waiting toast starts when it is displayed" | automated | covered |
| TO-78 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | When a toast stops being held, the clock starts again from the beginning; it doesn't go on from where it was. | clock.html: "when the mouse leaves the toasts, their clocks start again from the beginning", "touching a toast holds them all until the finger is lifted, and then the clocks start again", "when the focus leaves the toasts, their clocks start again from the beginning" | automated, testdriver | covered |
| TO-79 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | When its text changes in more than its digits, at any depth, the clock starts again from the beginning. "1 file" to "2 files" is such a change. Another change isn't one of the text. | clock.html: "a change of text starts the clock again", "a change of digits and a word starts the clock again", "other changes don't start the clock again" | automated | covered |
| TO-80 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | When the texts are the same once every run of characters with the general category Nd is replaced by one "0", only the digits changed, and the clock goes on: with another number of digits, and with those of another numeral system. | clock.html: "a change of digits only doesn't start the clock again" | automated | covered (separators such as in "1,000": see ambiguity 3) |
| TO-113 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | "The user agent compares the text once in each rendering update." | clock.html: "filling a toast with the same text again doesn't start the clock again" | automated | covered |
| TO-81 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | Toasts time out before the animation frame callbacks run (#changes-to-html). | clock.html: "a toast times out before the animation frame callbacks run" | automated | covered |
| TO-82 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | A toast that times out is hidden with the hide popover algorithm, so `beforetoggle` and `toggle` fire. Derived from HTML: neither can be canceled. | clock.html: "a toast in a frame times out, with its events"; controls.html: "every toast goes away by itself, also one with a control" | automated | covered |
| TO-83 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | A toast has controls if a shadow-including descendant is a focusable area: any kind, at any depth, with a negative `tabindex` too, and in open and closed shadow trees. | stack.html: "what counts as a control", "links, frames, and media controls count as controls where they can be focused", "a button in a closed shadow tree counts as a control"; controls.optional.html: "a toast with controls stays longer than one with the same text and none" | automated | covered |
| TO-84 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | For a waiting toast, this asks what would be a focusable area if the toast were displayed. | stack.html: "what counts as a control", "toasts with controls leave one place free", "a waiting toast that loses its controls doesn't wait for others with controls" | automated | covered |
| TO-85 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | What isn't a focusable area is no control (disabled, inert, hidden, a link without an address), nor is one that is focusable only because it scrolls, nor the toast itself. | stack.html: "what doesn't count as a control", "a focusable toast has no controls unless something in it is focusable"; controls.html: "what doesn't make a toast stay longer" | automated | covered |
| TO-86 | [#clock](https://arronei.github.io/HTML-Additions/toasts/spec/#clock) | The display time is looked at when the time is up: a toast that gets a button while it is displayed stays longer, and one that loses its button doesn't. The clock doesn't start again for that. | controls.html: "a toast that loses its controls while it is displayed doesn't stay longer"; controls.optional.html: "a toast that gains its controls while it is displayed stays longer" | automated | covered (that it stays longer is a "should", so in the optional file) |
| TO-87 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | "A toast that has controls times out like any other." | controls.html: "every toast goes away by itself, also one with a control" | automated | covered (if it goes within 50 seconds: see [Time](#how-long-the-tests-take)) |
| TO-88 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | Its display time should be longer than that of a toast with the same text and no controls, by at least 20 seconds. | controls.optional.html: "every toast goes away by itself, and one with a control stays longer", "a toast with controls stays at least 20 seconds longer", "a toast with controls stays longer than one with the same text and none" | automated | covered (a "should", kept as one by the owner on 2026-12-23, so in an optional file; open issue) |
| TO-89 | [#example-alert](https://arronei.github.io/HTML-Additions/toasts/spec/#example-alert) | `role="alert"` "doesn't change how long the toast stays". | controls.html: "what doesn't make a toast stay longer" | automated | covered (an example says it) |
| TO-90 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | Authoring: offer the action somewhere else too, and a button that closes the toast. | — | — | untestable: advice to authors |
| TO-91 | [#controls](https://arronei.github.io/HTML-Additions/toasts/spec/#controls) | A toast doesn't close when one of its buttons is pressed, unless the button hides it. | showing.html: "pressing a button in a toast doesn't close the toast", "a toast fires beforetoggle and toggle, and a button can hide it" | testdriver | covered |
| TO-92 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | The user agent must provide a way to move focus to the newest displayed toast from anywhere in the page, and back; where a key moves between areas of the window, the toasts should be one. | manual/browser-interface-manual.html steps 1 and 2; native demo | manual | partly: the key is the user agent's own |
| TO-93 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | A toast's controls are in the page's focus order, at the place of the toast in the document, "as for any popover shown without a trigger", also when a button showed it. | keyboard.html: "Tab reaches a toast's controls at its place in the document, also when a button showed it" | testdriver | covered |
| TO-94 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | Derived from #modal: they are in it too while a modal dialog is open. | modal.html: "Tab reaches a toast from a modal dialog" | testdriver | covered |
| TO-95 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | A close request hides a toast if focus is in it: on a control, on the toast itself, or in a shadow tree. Derived from HTML: a page that cancels the `keydown` event keeps it. | keyboard.html: "Escape hides the focused toast, and focus moves on", "which Escape hides a toast" | testdriver | covered |
| TO-96 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | If a popover or dialog inside that toast is open and can be closed that way, the close request closes that first. A manual popover can't. | keyboard.html: "Escape closes a menu that is open in a toast before the toast", "Escape closes a dialog that is open in a toast before the toast", "Escape hides a toast with a manual popover in it, or with a menu open elsewhere" | testdriver | covered (what is left open in a toast that goes: see [Ambiguities](#ambiguities)) |
| TO-97 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | It then hides only that toast, and nothing else: no other toast, dialog, or auto popover, and no close watcher of the page gets it. | keyboard.html: "Escape in a toast closes nothing but the toast", "Escape in a toast doesn't close the dialog", "Escape hides the focused toast, and focus moves on" | testdriver | covered |
| TO-98 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | Otherwise it goes to whatever it would have gone to without the toast. | keyboard.html: "with focus elsewhere, Escape goes where it goes without toasts", "Escape hides the focused toast, and focus moves on" | testdriver | covered |
| TO-99 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | When a toast that contains the focus is hidden, in any way, focus moves to the next newer displayed toast that has controls, or else the next older one, in the order in which they were displayed. | keyboard.html: "focus moves to a newer toast with controls, then an older one, then back", "focus moves to the nearest toast in the stack", "which toast is newer is the order of display, not of the document", "focus doesn't move to a toast that is waiting", "Escape hides the focused toast, and focus moves on" | automated, testdriver | covered |
| TO-100 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | "It goes to the first of that toast's controls": the first focusable area in it, also one that Tab doesn't reach. | keyboard.html: "focus goes to the first control of the next toast" | automated | covered |
| TO-101 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | If there is none, it returns to the element that had focus before the user moved to the toasts, however often the user moved between toasts since. | keyboard.html: "closing a toast with its own button gives focus back", "after moving between toasts, focus goes back to the element before them", "focus moves to a newer toast with controls, then an older one, then back" | automated, testdriver | covered |
| TO-102 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | "if that can still be focused": otherwise the focus goes nowhere else. | keyboard.html: "focus doesn't go back to an element that can't be focused any more" | automated | covered |
| TO-103 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | "Neither scrolls the page." | keyboard.html: "moving the focus on, or back, doesn't scroll the page" | automated | covered |
| TO-104 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | For a toast that is removed from the document, HTML's focus fixup applies instead. | keyboard.html: "removing a toast that has the focus moves it nowhere" | automated | covered |
| TO-105 | [#keyboard](https://arronei.github.io/HTML-Additions/toasts/spec/#keyboard) | Hiding a toast that doesn't contain the focus moves nothing. | keyboard.html: "focus moves only when the toast that has it is hidden" | automated | covered |
| TO-106 | [#missed](https://arronei.github.io/HTML-Additions/toasts/spec/#missed) | A toast that times out is added to the document's past toasts, as text with the time, and the user agent must let the user read them in its own interface. It must drop them with the document. | manual/browser-interface-manual.html step 5; native demo | manual | partly: the interface is the user agent's own |
| TO-107 | [#missed](https://arronei.github.io/HTML-Additions/toasts/spec/#missed) | A toast that the user closed, or that the page hid, isn't added. | manual/browser-interface-manual.html step 5; native demo | manual | partly, as the row above |
| TO-108 | [#missed](https://arronei.github.io/HTML-Additions/toasts/spec/#missed) | The list isn't exposed to the page. | — | — | untestable: there is no name to look for |
| TO-109 | [#security-privacy](https://arronei.github.io/HTML-Additions/toasts/spec/#security-privacy) | A frame's toasts are in the frame's own viewport. | stack.html: "a page and a frame in it have separate stacks" | automated | covered |
| TO-110 | [#security-privacy](https://arronei.github.io/HTML-Additions/toasts/spec/#security-privacy) | The interface for past toasts must make clear that they came from the page. | manual/browser-interface-manual.html step 5 | manual | partly, as TO-106 |
| TO-111 | [#security-privacy](https://arronei.github.io/HTML-Additions/toasts/spec/#security-privacy) | User agents "should use few distinct times", and "should limit how fast they are announced". | — | — | untestable: no number is given |
| TO-112 | [#example-detect](https://arronei.github.io/HTML-Additions/toasts/spec/#example-detect) | An unsupported value is `manual`, so the example's detection works. | showing.html: "popover reflects the toast keyword" | automated | covered |

## How long the tests take

With the polyfill, whose shortest toast stays 5.6 seconds, the whole suite takes about 90 seconds. Where T is how long a browser leaves a toast of one word, and C one
of one word with a button:

| File | Takes about | With the polyfill |
| --- | --- | --- |
| time.html | 2 × T + 2 seconds | 13 |
| clock.html | T + 5 seconds | 11 |
| controls.html | C, and at most 52 seconds | 26 |
| controls.optional.html | the longer of C and T + 20 | 26 |
| the other nine | 19 seconds in all, whatever the times are | 19 |

- **controls.html** has to see a toast with a button go. web-platform-tests gives a file with the `long` timeout 60
  seconds, so it waits for 50.

  A browser whose toast with a button stays longer than that conforms, because the spec sets no upper limit, and fails
  the first subtest of this file. For one that leaves a word 6 seconds, that is 44 seconds more than without a button.

  In controls.optional.html, the first subtest waits until 39 seconds after the toast without a button.
- **clock.html** runs thirteen frames at once, each with a toast list and clocks of its own, and compares every toast with one that nothing touches. Its 17 subtests share the one run.
- **time.html** runs its second subtest beside the first one, in three frames. It fits in 60 seconds also in a browser that leaves a word for 20.
- What makes a toast wait is seen without waiting: whether a toast has controls decides at once whether a message may pass it (#waiting).
- In a browser without the feature, everything fails in 3 seconds.

The tests assume no number of seconds, except that no toast goes within 2 seconds (#display-time), that a one-word
toast that nothing holds goes within 20, and the 50 above. **They need the default setting**: a browser or system that
is set to keep messages until they are closed conforms, and fails these four files.

**They need the window to have the focus**, and say so first when it doesn't: toasts are held in a window that the
user isn't working in. Chromium's own web test runner is believed to give a `long` test only 30 seconds (not checked
here). There, the two files about controls would need longer.

Not automated, because this repository's runner has no command for it: `test_driver.minimize_window()` could check that a hidden document holds its toasts
where a runner supports it.

## Subtests that pass in a browser without the feature

None, so [baseline-passes.json](baseline-passes.json) is empty. `node tools/run-tests.mjs --baseline toasts` exits 0. Each subtest first checks that `popover` returns "toast",
because without the feature `popover="toast"` is `popover="manual"`, and much of what a toast does not do, such as closing other popovers, would seem to hold.

## Changes to existing subtests (needs owner approval)

No existing subtest was renamed or removed. Except for the ones below, new cases are in new subtests.

### Loosened: approved by the owner 2026-12-23

The spec says that a toast with something to press *should* stay longer, and the owner decided that it stays a "should". So a browser that adds less, or nothing, conforms, and no longer fails a required test.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| controls.html "every toast goes away by itself, and one with a control stays longer" | In controls.html, a required test. Among its assertions: "a toast with a button gets at least 20 seconds more (#controls)" and "and so does one with a link". | Moved, word for word, to [controls.optional.html](controls.optional.html). A name that ends in `.optional.html` is how web-platform-tests marks a test of a "should". | #display-time: "it should be longer still for a toast that has controls, as [#controls] says". #controls: "So its display time should be longer than that of a toast with the same text and no controls, by at least 20 seconds." |

What the spec requires of it is still in controls.html, in the new subtest "every toast goes away by itself, also one with a control": a toast is there long enough to be noticed, every toast goes, with a button, a link, or
neither ("A toast that has controls times out like any other"), and the popover events fire. Only the two assertions about 20 seconds are now optional.

### Not loosened

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| time.html "focus or the pointer in one toast holds them all" | Four waits, one after the other: a toast that nothing holds, one held by the focus, one held by the mouse, and one let go. | The same four assertions, with the same messages, in three frames at once. | It took 4 × T + 3 seconds, and so more than the 60 that a test gets in a browser that leaves a word 15 seconds, which the test otherwise allows. |
| time.html "a longer text stays longer" | — | First checks `document.hasFocus()`. | In a window without the focus no toast goes, and the message didn't say so. |
| resources/toasts.js | The helpers for the first subtests. | The same, and new ones after them. | For the new subtests. |

The questions about existing subtests that were here are settled: the 20 seconds by the owner, "Escape hides the focused toast, and focus moves on" by the spec, which now says that the focus "goes to the first of that toast's controls", and the length of time.html by the change above.

## Expected failures with the polyfill

101 of 147 subtests pass with the polyfill. The 46 in [expected-failures.json](../polyfill/expected-failures.json) were sorted with a script that can do more: the
[reference model](#mutation-check) passes all 127 that there were before toasts-box.html, so none of those is a **limit of script**. In toasts-box.html, 14 fail.

**Polyfill gap** (35): script could do it, and the polyfill doesn't.

- showing.html "a toast's default role is status" (listed before), and accessibility.html "an element with no role of
  its own is a status when it is a toast", "a toast keeps a role of its own" (for the plain toast it compares with),
  "the default role is only for the toast state", and "a toast with role="none", presentation, or generic is a
  status": the polyfill leaves the role that the browser gives.

  It could write a `role` attribute, which the page would see.
- modal.html "a dialog doesn't change where a toast is in the document" (listed before): the toast is moved into the dialog, because script can't
  undo the inertness. Leaving it would take an imitation of the modal dialog, with `inert` on the rest of the page. The model lies to the page about `parentNode`.
- modal.html "no click in a toast light dismisses a dialog, and one outside does", and "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()": only for a dialog that isn't modal, which toasts aren't moved into. The `closedby` attribute could be
  taken away during the press.
- showing.html "no way to show a toast moves focus, also when the toast is a dialog element": the polyfill takes only `autofocus` away. It could make the toast inert for that moment.
- showing.html "a toast in a shadow tree", and "buttons and attribute changes work for a toast in a shadow tree": the style sheet and the observers are only the document's. `attachShadow()` could be wrapped to add them.
- keyboard.html "Tab reaches a toast's controls at its place in the document, also when a button showed it": the browser shows it, with the button as its trigger. The polyfill could
  show it without one.
- toasts-box.html, 14 of its 20 subtests: the polyfill doesn't read `::toasts` rules, which browsers drop from style sheets. It could
  parse the style sheets itself, and lay the toasts out by them.
- stack.html "a button in a closed shadow tree counts as a control": `attachShadow()` could be wrapped.
- stack.html "the corner in a page with dir="rtl"", and with `style="writing-mode: vertical-rl"` and `style="writing-mode: vertical-lr; direction: rtl"`, and "the corner in a page whose body has style="direction: rtl"" and `style="writing-mode: vertical-rl"`: the corner is always the
  bottom right one. The script could read the page's direction and writing mode.
- stack.html "a toast is above an element that goes fullscreen", and "a toast can be used while an element is fullscreen": the toast could be moved into that element, as into a dialog.
- clock.html "a change of digits only doesn't start the clock again": the polyfill compares the whole texts. It could leave the digits out.
- clock.html "a change of an image's text alternative starts the clock again": the polyfill doesn't read `alt`.

**Polyfill bug** (10): the polyfill does something the spec rules out.

- modal.html "the inert attribute applies to toasts over a modal dialog": moving a toast into the dialog takes it out of an inert part of the page, so it can be used.
- stack.html "a menu inside a toast is above the toasts": the polyfill shows the toasts again when a popover opens, which puts them on top of it.
- stack.html "the line of text that a toast with controls leaves room for has the root element's font size": it measures a line in the toast's own style.
- stack.html "a toast is displayed after the animation frame callbacks of a rendering update": it displays toasts in such a callback.
- keyboard.html "Escape closes a menu that is open in a toast before the toast", and "Escape closes a dialog that is open in a toast before the toast": it hides the toast.
- keyboard.html "moving the focus on, or back, doesn't scroll the page": it gives the focus back without `preventScroll`.
- keyboard.html "after moving between toasts, focus goes back to the element before them": when the attribute changes, the polyfill forgets that the toast had the focus.
- controls.html "a toast that loses its controls while it is displayed doesn't stay longer", and controls.optional.html "a toast that gains its controls while it is displayed stays longer": the time is set when the toast is displayed, and a change of
  its controls alone doesn't change it.

Both failures listed before this work are polyfill gaps. The polyfill's README had them under its differences without a label.

## Mutation check

Wrong implementations were made from a reference model: a separate script, outside this repository, that began as a
copy of the polyfill and passes all 127 subtests that there were before toasts-box.html, in a window of 1024 × 768 and one of 800 × 600.

It looks at every toast in every frame, writes a `role` attribute, and overrides `parentNode` and `source`, which a
real page would notice. Each row is one tempting mistake.

The four files with long waits were run only for mistakes about time, and the others only for the rest.

| Wrong implementation | Caught by, for example |
| --- | --- |
| The keyword is matched case-sensitively | showing.html "popover reflects the toast keyword" |
| The keyword is matched with Unicode case folding | showing.html "the toast keyword joins the others, which keep their states" |
| White space around the keyword is ignored | showing.html "the toast keyword joins the others, which keep their states" |
| The IDL attribute returns the attribute as it was written | showing.html "popover reflects the toast keyword" |
| Showing a toast hides auto popovers, as showing an auto popover does | popovers.html "toasts, nested auto popovers, and hint popovers leave each other open" |
| Showing a toast hides hint popovers | popovers.html "toasts, nested auto popovers, and hint popovers leave each other open" |
| A new toast replaces the ones there are | showing.html "toasts and other popovers don't hide each other" |
| A click outside hides toasts | showing.html "a toast isn't light dismissed" |
| Opening a modal dialog hides toasts | modal.html "a dialog that opens and closes doesn't disturb a toast" |
| The popover focusing steps run | showing.html "showing a toast never moves focus" |
| The dialog focusing steps run for a dialog element that is a toast | showing.html "no way to show a toast moves focus, also when the toast is a dialog element" |
| The events have no source | showing.html "buttons show, hide, and toggle a toast, and are the source of its events" |
| Removing a toast from the document fires its events | showing.html "removing a toast from the document hides it, without events" |
| A change from toast to another state leaves the popover open | showing.html "changing the attribute to another state hides the toast" |
| Any change of the attribute hides the toast, also of its case only | accessibility.html "the default role is only for the toast state" |
| A toast that is moved with moveBefore() goes to the end of the list | stack.html "a toast that is moved with moveBefore() keeps its place" |
| A toast that is shown again gets its old place | stack.html "a toast that is shown again is the last in the list" |
| showPopover() displays the toast at once | stack.html "a toast is displayed by the next rendering update, not by showPopover()" |
| Every toast is displayed, whether it fits or not | stack.html "a page and a frame in it have separate stacks" |
| At most three toasts are displayed, whatever the room | accessibility.html "an element with no role of its own is a status when it is a toast" |
| One toast is displayed at a time | showing.html "a toast's default role is status" |
| A toast that is too tall never appears, even alone | stack.html "a toast alone never waits" |
| Any toast that fits passes the waiting ones | stack.html "every toast waits for one without controls that was shown before it" |
| No toast passes another, also not a message without controls | stack.html "a button in a closed shadow tree counts as a control" |
| A toast with controls passes waiting ones with controls | stack.html "a waiting toast that loses its controls doesn't wait for others with controls" |
| The newest waiting toast is displayed first | stack.html "a page and a frame in it have separate stacks" |
| No place is kept free after a toast with controls | stack.html "the line of text that a toast with controls leaves room for has the root element's font size" |
| A place is kept free after every toast | stack.html "the line of text that a toast with controls leaves room for has the root element's font size" |
| Displayed toasts go back to waiting when the viewport shrinks | stack.html "a waiting toast is displayed when the viewport grows" |
| Controls don't count when a toast waits | stack.html "a button in a closed shadow tree counts as a control" |
| A waiting toast has no controls, because nothing in it is rendered (the literal reading of "focusable area") | stack.html "links, frames, and media controls count as controls where they can be focused" |
| Only button elements are controls | stack.html "links, frames, and media controls count as controls where they can be focused" |
| Only what Tab reaches is a control, so not tabindex="-1" | stack.html "what counts as a control" |
| Shadow trees aren't looked into | stack.html "a button in a closed shadow tree counts as a control" |
| Closed shadow trees aren't looked into | stack.html "a button in a closed shadow tree counts as a control" |
| A link without an address is a control | stack.html "what doesn't count as a control" |
| A disabled button is a control | keyboard.html "focus goes to the first control of the next toast" |
| A hidden button is a control | stack.html "what doesn't count as a control" |
| An element that scrolls is a control, as keyboard-focusable scrollers are focusable | stack.html "what doesn't count as a control" |
| A focusable toast has controls for that alone | stack.html "a focusable toast has no controls unless something in it is focusable" |
| New toasts go to the far end of the stack | stack.html "toasts form one stack, newest nearest the edge" |
| The stack is in the order the toasts were shown, not displayed | stack.html "a toast without controls passes waiting toasts with controls, and the last one displayed is nearest the edge" |
| The stack doesn't close gaps | stack.html "a modal dialog inside a toast is above the toasts" |
| Toasts overlap in a pile | stack.html "the corner in a page with dir="ltr"" |
| Toasts are in the middle, as other popovers are | reftests/above-dialog.html "looks like above-dialog-ref.html" |
| Always the bottom right corner | stack.html "the corner in a page whose body has style="direction: rtl"" |
| The page's direction counts, and its writing mode doesn't | stack.html "the corner in a page whose body has style="writing-mode: vertical-rl"" |
| Each toast goes to the corner of its own direction | stack.html "the writing mode of a toast doesn't change where the stack is" |
| The top layer keeps the order in which things were added | modal.html "Tab reaches a toast from a modal dialog" |
| Toasts are above later dialogs, and below later popovers | stack.html "a toast can be used while an element is fullscreen" |
| Toasts are below a fullscreen element, or inert behind it | stack.html "a toast can be used while an element is fullscreen" |
| Toasts are above a modal dialog and inert because of it | modal.html "Tab reaches a toast from a modal dialog" |
| With a modal dialog open, the inert attribute on an ancestor doesn't count | modal.html "the inert attribute applies to toasts over a modal dialog" |
| The toast is moved into the dialog in the document | modal.html "a dialog doesn't change where a toast is in the document" |
| A click in a toast dismisses a dialog with closedby=any | modal.html "a dialog inside a toast is light dismissed as usual" |
| The same, only for a dialog that isn't modal | modal.html "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()" |
| A click in a toast doesn't dismiss an auto popover | popovers.html "a click in a toast light dismisses an auto popover, and no click dismisses the toast" |
| A toast is a group, as other popovers are | accessibility.html "the default role is only for the toast state" |
| Every toast but an alert is a status | accessibility.html "a toast keeps a role of its own" |
| An element's own role gives way to status | accessibility.html "an element with no role of its own is a status when it is a toast" |
| The role stays when the element is no toast any more | accessibility.html "the default role is only for the toast state" |
| Pressing a button in a toast closes it | showing.html "pressing a button in a toast doesn't close the toast" |
| Escape does nothing in a toast | keyboard.html "Escape closes a dialog that is open in a toast before the toast" |
| Escape with the focus elsewhere hides the newest toast | keyboard.html "with focus elsewhere, Escape goes where it goes without toasts" |
| Escape in a toast hides them all | keyboard.html "Escape closes a menu that is open in a toast before the toast" |
| Escape hides the toast and goes on to the dialog or popover | keyboard.html "Escape in a toast doesn't close the dialog" |
| Escape works although the page canceled the keydown event | keyboard.html "which Escape hides a toast" |
| The toast comes after the button that showed it in the Tab order, as other popovers do | keyboard.html "Tab reaches a toast's controls at its place in the document, also when a button showed it" |
| The focus is lost when a toast that has it is hidden | keyboard.html "closing a toast with its own button gives focus back" |
| The focus always goes back to the page, past the other toasts | keyboard.html "moving the focus on, or back, doesn't scroll the page" |
| Hiding any toast moves the focus | keyboard.html "focus moves only when the toast that has it is hidden" |
| The focus goes to a toast without controls | keyboard.html "Escape hides the focused toast, and focus moves on" |
| The focus goes to a waiting toast | keyboard.html "focus doesn't move to a toast that is waiting" |
| Older toasts come before newer ones | keyboard.html "focus moves to a newer toast with controls, then an older one, then back" |
| The focus goes to the newest toast, not the next newer one | keyboard.html "focus moves to the nearest toast in the stack" |
| The focus goes to the oldest toast, not the next older one | keyboard.html "focus moves to the nearest toast in the stack" |
| Moving between toasts changes where the focus goes back to | keyboard.html "after moving between toasts, focus goes back to the element before them" |
| Every text gets the same time | time.html "a longer text stays longer" |
| A toast stays less than a second | time.html "a longer text stays longer" |
| Controls add no time | controls.optional.html "a toast with controls stays longer than one with the same text and none" |
| Controls add 10 seconds | controls.optional.html "a toast with controls stays at least 20 seconds longer" |
| A toast with controls stays until it is closed | controls.html "every toast goes away by itself, also one with a control" |
| Whether a toast has controls is decided once, when it is displayed | controls.html "a toast that loses its controls while it is displayed doesn't stay longer" |
| An alert stays until it is closed | controls.html "what doesn't make a toast stay longer" |
| The clock starts when the toast is shown, also while it waits | clock.html "the clock of a waiting toast starts when it is displayed" |
| A change of text doesn't start the clock again | clock.html "a change of an image's text alternative starts the clock again" |
| Only a change of the toast's own child nodes counts as a change of text | clock.html "a change of an image's text alternative starts the clock again" |
| Any change in the toast starts the clock again | clock.html "other changes don't start the clock again" |
| After being held, the clock goes on from where it was | clock.html "touching a toast holds them all until the finger is lifted, and then the clocks start again" |
| Pointing doesn't hold | clock.html "a mouse that rests where toasts appear holds them, in its document only" |
| Focus doesn't hold | clock.html "focus holds toasts for as long as it lasts" |
| Touching doesn't hold | clock.html "touching a toast holds them all until the finger is lifted, and then the clocks start again" |
| A tap holds for good, as :hover sticks after a tap | clock.html "touching a toast holds them all until the finger is lifted, and then the clocks start again" |
| Only the toast that is pointed at, touched, or focused is held | clock.html "a mouse that rests where toasts appear holds them, in its document only" |
| Focus on the toast itself doesn't hold | clock.html "when the focus leaves the toasts, their clocks start again from the beginning" |
| A pointer that rests where a toast appears doesn't hold until it moves | clock.html "a mouse that rests where toasts appear holds them, in its document only" |
| Toasts in a frame that doesn't have the focus are held | clock.html "a toast in a closed details element times out" |
| Timing out fires no events | clock.html "a toast in a frame times out, with its events" |
| A toast that times out is only made invisible | clock.html "a toast in a closed details element times out" |
| The line that is kept free has 16-pixel text, whatever the root element's font size | stack.html "the line of text that a toast with controls leaves room for has the root element's font size" |
| The line that is kept free has the toast's own font size | stack.html "the line of text that a toast with controls leaves room for has the root element's font size" |
| Toasts are displayed before the animation frame callbacks run | stack.html "a toast is displayed after the animation frame callbacks of a rendering update" |
| Toasts are displayed a task after the rendering update | stack.html "a toast is displayed after the animation frame callbacks of a rendering update" |
| Toasts time out after the animation frame callbacks | clock.html "a toast times out before the animation frame callbacks run" |
| The `::backdrop` of a waiting toast is rendered | reftests/waiting-backdrop.html "looks like above-dialog-ref.html" |
| A toast in a closed details element waits until it can be seen | clock.html "a toast in a closed details element times out" |
| The corner goes by the root element only, and not by the body's direction and writing mode | stack.html "the corner in a page whose body has style="direction: rtl"" |
| Each toast goes to the corner of its own writing mode | stack.html "the writing mode of a toast doesn't change where the stack is" |
| What opens inside a toast is painted under the toasts, as everything else | stack.html "a modal dialog inside a toast is above the toasts" |
| The same, only for a dialog, and toasts that are displayed after it | stack.html "a modal dialog inside a toast is above the toasts" |
| Toasts are above a fullscreen element and inert because of it | stack.html "a toast can be used while an element is fullscreen" |
| A press that begins in a toast and ends outside dismisses a dialog | modal.html "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()" |
| A press that begins outside and ends in a toast dismisses a dialog | modal.html "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()" |
| role="none", presentation, and generic are kept | accessibility.html "a toast with role="none", presentation, or generic is a status" |
| Only toasts in the document tree are toasts, and not those in shadow trees | showing.html "buttons and attribute changes work for a toast in a shadow tree" |
| Escape hides a toast although a menu or a dialog in it is open | keyboard.html "Escape closes a dialog that is open in a toast before the toast" |
| The same, only for a dialog | keyboard.html "Escape closes a dialog that is open in a toast before the toast" |
| Escape does nothing while a manual popover in the toast is open | keyboard.html "Escape hides a toast with a manual popover in it, or with a menu open elsewhere" |
| "Newer" is by the order in the document | keyboard.html "which toast is newer is the order of display, not of the document" |
| The focus goes to the last control of the next toast | keyboard.html "focus goes to the first control of the next toast" |
| The focus goes to the first control that Tab reaches | keyboard.html "focus goes to the first control of the next toast" |
| The focus goes to the next toast itself | keyboard.html "moving the focus on, or back, doesn't scroll the page" |
| The page scrolls to the element that gets the focus back | keyboard.html "moving the focus on, or back, doesn't scroll the page" |
| When that element can't be focused, the focus goes to the first button of the page | keyboard.html "focus doesn't go back to an element that can't be focused any more" |
| Removing a toast from the document moves the focus as hiding it does | keyboard.html "removing a toast that has the focus moves it nowhere" |
| A change of digits starts the clock again | clock.html "a change of digits only doesn't start the clock again" |
| Only the digits 0 to 9 are digits | clock.html "a change of digits only doesn't start the clock again" |
| Digits are compared one by one, so "9" to "10" is a change of text | clock.html "a change of digits only doesn't start the clock again" |
| A change of digits excuses any other change, so "1 file" to "2 files" doesn't start the clock again | clock.html "a change of digits and a word starts the clock again" |
| The label of a button is part of the toast's text | clock.html "a change of a button's label or of hidden text doesn't start the clock again" |
| The text of a link isn't part of it | clock.html "a change of text starts the clock again" |
| The text alternatives of images aren't part of it | clock.html "a change of an image's text alternative starts the clock again" |
| Hidden text is part of it | clock.html "showing text that was hidden starts the clock again" |
| Text that aria-hidden hides is part of it | clock.html "a change of a button's label or of hidden text doesn't start the clock again" |
| When the mouse leaves, the clock goes on from where it was | clock.html "when the mouse leaves the toasts, their clocks start again from the beginning" |
| Pointing at a menu inside a toast doesn't hold the toasts | clock.html "pointing at a menu inside a toast holds the toasts, wherever the menu is" |

136 wrong implementations, all caught by the tests as they are now.

These subtests caught none: "the inert attribute applies to toasts" (modal.html), "a toast inside an auto popover"
(popovers.html), "a toast fires beforetoggle and toggle, and a button can hide it" (showing.html), "any HTML element
can be a toast" (showing.html), "the popover methods work on a toast as on other popovers" (showing.html).

A script on top of the browser's own popovers has those right by itself. A native implementation might not. One
mistake can't be made with a script: a toast painted above a fullscreen element that is inside another toast.

Chromium makes everything outside a fullscreen element inert, so the model can't tell.

The other way round, five versions of the model that conform and differ from it pass all of those 127, so the tests don't ask
for more than the spec does there: toasts with a padding of 16 by 24 pixels, a shortest time of 10 seconds and one of
18, 1.2 seconds a word, and 35 seconds more for a button.

A version that adds 10 seconds for a button, or none, fails only controls.optional.html.

## Ambiguities

An earlier list of 18 was settled in the spec, which now defines a toast's text, what fits, the corner, the order of the top layer, presses, <kbd>Escape</kbd>, where the focus goes, the roles, changes of digits, what opens inside a toast, and when texts are compared. One is left. It contradicts no test.

1. **What is open in a toast that goes.** When a toast is hidden, a menu or a modal dialog inside it isn't rendered
   any more, but stays open. A dialog then keeps the page inert, with nothing to close.

   A toast with a menu open can time out if neither the mouse nor the focus is in it. HTML has the same for a manual
   popover. Not tested.

   Recommended: hide the popovers and close the dialogs inside the toast with it, or hold a toast in which one is
   open.
