# `confirm` attribute polyfill

A working JavaScript implementation of [The Confirm Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [confirm-attribute.js](confirm-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `confirm` natively. |
| [demo.html](demo.html) | The spec's examples, running live. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="confirm-attribute.js"></script>

<form action="/files/report.pdf/delete" method="post">
  <button confirm="Delete report.pdf? You can't undo this.">Delete</button>
</form>
```

The script listens for `click` and `submit` on `window`, so elements added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless. The tests wait for the prompt's `close` event, so give Chrome a time
budget:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom confirm-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 16 tests pass in Chrome. The conformance tests in [../tests/](../tests/) also pass with the polyfill:
`node tools/run-tests.mjs --polyfill confirm-attribute`.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `applies`, `needsConfirmation` |
| 2.2 The IDL attributes | `confirmMessage` getter and setter, `onconfirm`, `ondecline` |
| 2.3 Events | `closeTheConfirmPrompt` |
| 3.1 The confirm prompt | `showThePrompt`, `confirmLabel` |
| 3.2 Asking | `askForConfirmation`, `closeTheConfirmPrompt` |
| 3.3–3.5 Activation behavior | the `click` listeners on `window`, and the replayed click |
| 3.6 Form submission | `asksInSubmit`, the capturing `submit` listener on `window` |
| 4 The `::confirm` pseudo-element | not polyfilled; see below |

## How it works

- **Buttons, links, commands, and popovers.** A `click` listener on `window` runs after the page's own listeners. If
  none of them canceled the click, it cancels it, shows the prompt, and, if the user confirms, dispatches a copy of
  the click at the element. The copy runs the browser's own activation behavior, so reset, `commandfor`,
  `popovertarget`, and links (with `target`, `download`, and modifier keys) work as they do natively. A capturing
  listener hides the copy from the page's `click` listeners, so each activation fires `click` once.
- **Submit buttons.** The browser fires `submit` only after constraint validation passes, so a capturing `submit`
  listener on `window` stops that first `submit` event before the page sees it, shows the prompt, and, if the user
  confirms, calls `form.requestSubmit(submitter)`. That covers clicks, implicit submission, and `requestSubmit()`.
- **The prompt** is a modal `<dialog class="confirm-prompt" role="alertdialog">`, added to the end of `<body>` and
  removed when it closes. `aria-labelledby` points at the message, and focus starts on Cancel. `showModal()` makes the
  rest of the page inert and moves focus back when it closes.

## Where the polyfill differs from the spec

1. **No `::confirm`.** Script can't add a pseudo-element. Style `dialog.confirm-prompt` and
   `dialog.confirm-prompt::backdrop` instead. The prompt inherits from `<body>`, not from the element.
2. **English labels.** Cancel and the fallback OK aren't localized.
3. **Accessible name.** The confirm button's label comes from `aria-labelledby`, `aria-label`, the text content or
   value, and `title`, which is close to, but not, the full accessible name computation.
4. **Stopped clicks.** A `click` listener that calls `stopPropagation()` keeps the click from reaching `window`, so
   the action runs with no prompt. A `click` listener on `window` added after the polyfill sees the click after it, so
   canceling there comes too late.
5. **Capturing `submit` listeners on `window`** added before the polyfill see the `submit` event that it stops.
6. **Removed elements.** The spec closes the prompt when the element is removed. The polyfill leaves it open, and
   when the user answers, fires nothing and doesn't run the action.
7. **`onconfirm="…"` and `ondecline="…"`.** Only the IDL attributes work; the content attributes aren't compiled.
8. **The prompt is in the DOM.** Page code that walks `<body>`, or listens for clicks, sees the dialog and its
   buttons.

## Notes for browser engines

- **Where to hook.** Ask in each element's activation behavior, after the disabled and fully active checks, and in
  the form submission algorithm after interactive validation. A canceled `click` then skips the prompt for free.
- **The prompt.** It's a modal dialog in the top layer with the `alertdialog` role, so the existing dialog machinery
  (inertness, focus restore, close requests, `::backdrop`) fits. Its contents can live in a user agent shadow tree.
- **Transient activation.** The action runs from the activation of the confirm button, so popups from
  `target="_blank"` aren't blocked.
- **Inline handlers.** Don't expose a `confirm` IDL attribute; `onclick="return confirm('…')"` must keep reaching
  `window.confirm()`.
