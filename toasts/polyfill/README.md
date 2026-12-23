# Toasts polyfill

A working JavaScript implementation of [Toasts](../spec/index.bs). It exists to show that the spec's behavior can be
built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [toasts.js](toasts.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `popover="toast"` natively, or doesn't support popovers at all. |
| [demo.html](demo.html) | The [demo](demo.html): the spec's examples, running live. |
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
another control. The spec gives the 20 as a least time, and leaves the rest to the browser.

## Run the tests

Open `test.html` in a browser. All 14 tests pass in Chrome 159. The conformance tests in [../tests/](../tests/) run with
the polyfill too: `node tools/run-tests.mjs --polyfill toasts` passes 19 of 21, and the 2 that fail are the expected
failures in [expected-failures.json](expected-failures.json), explained below.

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

1. **The default role.** Script can't give an element a default role without writing a `role` attribute, so a toast
   keeps the role `group` that browsers give a popover. *Fails one test in showing.html.*
2. **Toasts move in the document while a modal dialog is open**, as above, so a style rule such as `main > .toast`, or
   a script that looks at the toast's parent, sees the difference. Browsers without `moveBefore()` show the toast above
   the dialog, but inert. If the page removes the dialog while it is open, the toasts in it go too. *Fails one test in
   modal.html.*
3. **Attributes on the toast.** `--toast-shift` in `style`, `data-toast-waiting`, and for a moment `tabindex` can be seen
   by the page. `autofocus` is taken off while the toast is being shown.
4. **One stack.** Toasts that an author puts at different edges still count as one stack, and leave gaps for each
   other.
5. **Shadow trees.** `showPopover()` works on a toast in a shadow tree, but a button in the shadow tree that shows it
   isn't noticed, and changes to the `popover` attribute there aren't either.
6. **Assistive technologies.** Script can't tell whether a screen reader is still reading a toast, so that doesn't hold
   it.
7. **What counts as a control** is a list of elements and attributes, not the browser's own idea of what can be
   focused.
8. **English.** "Has controls" and the list of past toasts aren't localized.
9. **In a frame**, the clock stops when the page is hidden, but not when another window has the focus.
