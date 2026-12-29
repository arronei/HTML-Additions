# Toasts polyfill

A working JavaScript implementation of [Toasts](../spec/index.bs). It exists to show that the spec's behavior can be
built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [toasts.js](toasts.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `popover="toast"` natively, or doesn't support popovers at all. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. To check a browser's own implementation, use the [native demo](../demo/). |
| [expected-failures.json](expected-failures.json) | The conformance tests the polyfill is expected to fail, and why below. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="toasts.js"></script>

<button popovertarget="sent" popovertargetaction="show">Send</button>
<div id="sent" popover="toast">Message sent</div>
```

Load it early in the page, so that its listeners run before the page's own.

A browser keeps some of this in its own interface, where a page can't reach it. The polyfill puts it here instead:

| | |
| --- | --- |
| <kbd>F8</kbd> | Moves focus to the newest toast, and back. A browser would use its own key, such as <kbd>F6</kbd>. |
| <kbd>Shift</kbd>+<kbd>F8</kbd> | Lists the toasts that timed out. `toastsPolyfill.showPastToasts()` does the same. |
| `toastsPolyfill.userSettings.timeScale` | Stands in for the user's setting: `2` keeps toasts twice as long, `Infinity` until they are closed. Call `toastsPolyfill.refresh()` after changing it. |

A toast stays for 5 seconds and another 0.6 seconds for each word, and 20 seconds more if it has a button, a link, or
another control. The spec recommends the 20 as a least time, and leaves the rest to the browser.

## Run the tests

Open `test.html` in a browser. All 14 tests pass in Chrome 159. The conformance tests in [../tests/](../tests/) run with
the polyfill too: `node tools/run-tests.mjs --polyfill toasts` passes 101 of 147 subtests in about 90 seconds. The 46 that
fail are the expected failures in [expected-failures.json](expected-failures.json), and each has a reason in the
[differences](#where-the-polyfill-differs-from-the-spec) below.

## How it works

- **The browser does the popover part.** An unknown `popover` value means `manual`, so showing, hiding, the top layer,
  the events, and `:popover-open` are the browser's own. The polyfill wraps `showPopover()`, `hidePopover()`, and
  `togglePopover()`, and listens for `beforetoggle` for the buttons that don't call them.
- **The stack.** Each toast is placed in the corner by a style rule with no specificity, so any author rule wins, and
  moved away from the edge with `translate` and the custom property `--toast-shift`. Toasts moved to the top edge stack
  downwards.
- **Waiting.** A toast that doesn't fit has the attribute `data-toast-waiting`, which hides it.
- **Modal dialogs.** A modal dialog makes everything outside it inert, and script can't undo that. While one is open,
  the toasts are moved into it with `moveBefore()`, which keeps their state, and moved back when it closes.
- **Announcing.** `ariaNotify()`, or a hidden live region where there is none.

## Where the polyfill differs from the spec

Each difference that fails a conformance test says which kind it is: a *polyfill gap* (script could do it, and the polyfill
doesn't) or a *polyfill bug* (wrong). None of the failures is a limit of script. Things that no test can see are at the end.

1. **The default role.** *A polyfill gap.* A toast keeps the role `group` that browsers give a popover, or the `none` of its
   attribute. Script can only give it another by writing a `role` attribute, which the page would see. Fails showing.html "a toast's
   default role is status", and accessibility.html "an element with no role of its own is a status when it is a toast", "a toast keeps a
   role of its own" (only for the plain toast it compares with), "the default role is only for the toast state", and "a toast with
   role="none", presentation, or generic is a status".
2. **Toasts move in the document while a modal dialog is open**, as above, so a style rule such as `main > .toast`, or a
   script that looks at the toast's parent, sees the difference. *A polyfill gap:* leaving the toast in its place would take an imitation of
   the modal dialog, with `inert` on the rest of the page, or an override of `parentNode`. Fails modal.html "a dialog doesn't change where a toast is in
   the document". Browsers without `moveBefore()` show the toast above the dialog, but inert. If the page removes the
   dialog while it is open, the toasts in it go too.
3. **A modal dialog inside a toast.** *A polyfill bug.* The polyfill tries to move the toast into the dialog that is inside it, and
   `moveBefore()` throws a `HierarchyRequestError`, which shows in the console when the dialog opens and each time a toast is displayed while it is open. Meanwhile every toast is
   inert, and a toast that is displayed then isn't announced. No test fails for it.
4. **What opens inside a toast.** *A polyfill bug.* The polyfill shows the toasts again when a popover opens, which puts them above it, also above a menu that is inside a toast. And
   <kbd>Escape</kbd> hides the toast although a menu or a dialog in it is open. Fails stack.html "a menu inside a toast is above the toasts", and keyboard.html "Escape closes a menu that is open in a toast before the toast" and
   "Escape closes a dialog that is open in a toast before the toast".
5. **The `inert` attribute on an ancestor.** *A polyfill bug.* Moving a toast into a dialog takes it out of an inert part of the
   page, so it can be used. The polyfill could put `inert` on the toast meanwhile. Fails modal.html "the inert attribute applies to toasts over a modal
   dialog".
6. **Dialogs that aren't modal.** *A polyfill gap.* A click in a toast, or a press that begins or ends in one, dismisses a `closedby=any` dialog that was opened with
   `show()`, because toasts are moved only into modal ones. Script could take the attribute away during the press. Fails
   modal.html "no click in a toast light dismisses a dialog, and one outside does" and "a press that begins or ends in a toast doesn't light dismiss a dialog opened with show()".
7. **A `dialog` element that is a toast** takes the focus when it is shown. *A polyfill gap:* only `autofocus` is taken off,
   and a dialog focuses its first button without it. It could be made inert for that moment. Fails showing.html "no way to show a toast moves focus, also
   when the toast is a dialog element".
8. **Focus after a change of the attribute.** *A polyfill bug.* When a toast that has the focus is hidden because its
   `popover` attribute changed, the focus is lost: by the time the polyfill looks, the element is no toast any more. Fails keyboard.html
   "after moving between toasts, focus goes back to the element before them".
9. **Scrolling.** *A polyfill bug.* When the focus goes back to where the user was, the page scrolls to that element, because the polyfill leaves out `preventScroll`. Fails keyboard.html "moving the focus on, or
   back, doesn't scroll the page".
10. **Tab after a button that shows a toast.** *A polyfill gap.* The browser puts a popover's controls after the button that showed
    it. The polyfill could show the toast itself, without a source. Fails keyboard.html "Tab reaches a toast's controls at its place in the document, also when a button showed
    it".
11. **When controls count.** *A polyfill bug.* The time is set when the toast is displayed, so one that gains or loses its button
    later, with no change of text, keeps its first time. Fails controls.html "a toast that loses its controls while it is displayed doesn't stay longer", and
    controls.optional.html "a toast that gains its controls while it is displayed stays longer".
12. **A change of digits.** *A polyfill gap.* Any change of the text starts the clock again and is announced, also when only the digits change, so a countdown keeps its toast open. Script could compare
    the texts without their digits. Fails clock.html "a change of digits only doesn't start the clock again".
13. **Images.** *A polyfill gap.* The text of a toast leaves out the text alternatives of its images, which script could read. Fails clock.html "a change of an image's text alternative starts the clock again".
14. **What counts as a control** is a list of elements and attributes, not the browser's own idea of what can be focused.
    *A polyfill gap:* controls in a closed shadow tree aren't found, for which `attachShadow()` could be wrapped. Fails stack.html "a button in a closed shadow tree counts as a
    control".
15. **The place kept free** is for a line of text in the toast's own style, not in the default one. *A polyfill bug.* Fails stack.html "the line of text that a toast with controls leaves room for has the root element's
    font size".
16. **When a toast is displayed.** *A polyfill bug.* The polyfill displays toasts in an animation frame callback of its own, so the page's callbacks after it see them already, and one that is shown in a callback comes a frame late. It could use a
    `ResizeObserver`. Fails stack.html "a toast is displayed after the animation frame callbacks of a rendering update".
17. **The corner.** *A polyfill gap.* The stack is always at the bottom right, whatever the direction and the writing mode of the page. Fails
    stack.html "the corner in a page with dir="rtl"", the same with `writing-mode: vertical-rl` and with
    `writing-mode: vertical-lr; direction: rtl`, and "the corner in a page whose body has style="direction: rtl"" and `style="writing-mode: vertical-rl"`.
18. **Full screen.** *A polyfill gap.* A toast is under an element that goes fullscreen after it, and can't be used. Script could move it into that element, as into a
    dialog. Fails stack.html "a toast is above an element that goes fullscreen" and "a toast can be used while an element is fullscreen".
19. **Shadow trees.** *A polyfill gap.* `showPopover()` works on a toast in a shadow tree, but it isn't placed in the corner, because the polyfill's style sheet is the document's, and <kbd>Escape</kbd> doesn't hide it. A button
    in the shadow tree that shows it isn't noticed, and changes to the `popover` attribute there aren't either. The style sheet and the observer could be added to each shadow tree, with `attachShadow()` wrapped. Fails showing.html "a toast in a shadow tree" and "buttons and
    attribute changes work for a toast in a shadow tree".
20. **Attributes on the toast.** `--toast-shift` in `style`, `data-toast-waiting`, and for a moment `tabindex` can be seen
    by the page. `autofocus` is taken off while the toast is being shown.
21. **One stack.** Toasts that an author puts at different edges still count as one stack, and leave gaps for each
    other.
22. **Assistive technologies.** Script can't tell whether a screen reader is still reading a toast, so that doesn't hold
    it. Where the page has given a toast a live region role such as `alert`, it may be announced twice, once for that and once by the polyfill. A toast that is inert or hidden with `aria-hidden` is announced all the same.
23. **English.** "Has controls" and the list of past toasts aren't localized.
24. **Windows.** Typing in the browser's own address bar holds the toasts, because script can't tell that from another window. In a frame, the clock stops when the page is hidden, but not when another window has the focus.
25. **`::toasts`.** *A polyfill gap.* Browsers drop rules with a pseudo-element they don't know, so the polyfill doesn't see them, and every toast is placed by itself. A page
    moves the stack by styling each toast. The script could parse the style sheets. Fails 14 of the 20 subtests in toasts-box.html.
