# Built-in commands polyfill

A working JavaScript implementation of [More Built-in Commands](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [builtin-commands.js](builtin-commands.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the new commands natively. |
| [demo.html](demo.html) | The spec's examples, running live: copy, share, fullscreen, print, media, details, picker, step, and openable buttons with no script of their own. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="builtin-commands.js"></script>

<pre id="install">npm install html-additions</pre>
<button commandfor="install" command="copy">Copy</button>
```

The polyfill builds on the browser's own `command` and `commandfor` support, which ships in current browsers. It
listens on `window`, so buttons added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=10000 --dump-dom builtin-commands/polyfill/test.html | grep -E "PASS|FAIL"
```

All 13 tests pass in Chrome. They click buttons from script, which gives no user activation, so they stand in for the
clipboard, sharing, fullscreen, and printing. The conformance tests in [../tests/](../tests/) use real clicks and the
real features: `node tools/run-tests.mjs --polyfill builtin-commands`. The subtests listed in
[expected-failures.json](expected-failures.json) fail with the polyfill, for the reasons in the list below.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 New keywords, 2.2 Valid commands | `ANY_ELEMENT`, `MEDIA`, `DETAILS`, `isValidCommand` |
| 2.3 Buttons with no target | `NO_TARGET_NEEDED`, `commandTarget` |
| 2.4 Changes to the button's activation behavior | the `click` listener on `window` |
| 2.5 Copying text, 2.5.1 The `copied` event | `copyTheTextOfAnElement`, `fireCopied` |
| 2.6 Sharing a link | `shareALinkToAnElement` |
| 2.7 Fullscreen | `isShownFullscreen`, `runTheFullscreenCommand` |
| 2.8 Printing | `runThePrintCommand` |
| 2.9 Media, 2.10 Details | `runTheMediaCommand`, `runTheDetailsCommand` |
| 2.11 Pickers | `runTheShowPickerCommand` |
| 2.12 Stepping a value | `runTheStepCommand` |
| 2.13 Openable elements | `isOpenable`, `runTheOpenableCommand`, the style in a cascade layer, and the observer that closes an element when its attribute is removed |
| 2.14 The `command` IDL attribute | the `command` getter on `HTMLButtonElement` |
| 4 Accessibility considerations | `exposedState`, `updateExposedState` |

## Where the polyfill differs from the spec

1. **The event is untrusted.** Script can't fire a trusted `command` event, so `event.isTrusted` is `false` for the
   new commands. The conformance test events.html: "The command event for a new keyword is trusted" fails for this
   reason, and so does the native demo's command event check.
2. **Click listeners run first.** The polyfill acts in a `click` listener on `window`, so a page listener that calls
   `stopPropagation()` on the click also stops the command. `preventDefault()` on the click stops it, as it does
   natively.
3. **ARIA attributes.** The polyfill exposes the button's state by setting `aria-expanded` or `aria-pressed` on it,
   which scripts can see. It leaves an attribute the author set alone. It doesn't set `aria-controls`.
4. **Announcements** use `document.ariaNotify()` where it exists, in English.
5. **Cross-origin frames** can't be printed from script, so `print` on one does nothing. The conformance test
   print.html: "print on a cross-origin iframe prints the frame's document" fails for this reason.
6. **Copying** uses `navigator.clipboard.writeText()`, which may ask for permission where the spec says it
   mustn't.
7. **Browsers without `commandfor`.** The polyfill reads `commandfor` itself, but it doesn't add the popover and
   dialog commands or `commandForElement`.
8. **The `command` event isn't composed.** HTML fires the `command` event with `composed` set to true, and the
   polyfill's event for a new keyword has `composed` false, so where the target is in a shadow tree, listeners
   outside that tree don't see it. This is a gap in the polyfill, not a limit of script: passing `composed: true` when
   it creates the event would close it. The
   conformance test events.html: "The command event for a new keyword is composed, like the event for an existing one"
   fails until it is closed.
9. **The `copied` event** is fired from script, so it is untrusted, and it fires when the clipboard write's promise
   resolves instead of from a queued task. The conformance test copy.https.html: "The copied event is trusted" fails for
   this reason; script can't fire a trusted event, so this is a limit of script. The `input` and `change` events of a
   step aren't trusted either.
10. **A target shown fullscreen.** For an element in a closed shadow tree inside the target, script sees only its
    host as the fullscreen element. The host is still inside the target, so the result is the same.
11. **`commandForElement`** is left as the browser has it: `null` for a print or share button with no `commandfor`,
    which is also what the spec says for now.
12. **Buttons in shadow trees.** The polyfill finds the button from the click event's target, which at `window` is
    the shadow host, so a command button inside a shadow tree does nothing, with or without `commandfor`. The
    conformance test events.html: "A print button in a shadow tree, with no commandfor attribute, targets the
    document element" fails for this reason. For open shadow trees this is a gap in the polyfill, not a limit of
    script: reading `event.composedPath()` would find the button. For closed shadow trees script can't see the
    button at all.
13. **Openable elements don't match `:open`.** Script can't make an element match a pseudo-class, so the polyfill sets a
    `data-openable-open` attribute on an open element; style that instead of `:open`. The conformance test
    openable.html: "An open openable element matches :open" fails for this reason.
14. **User validity.** Script has no direct way to mark a control as changed by the user, and the polyfill doesn't, so
    after `step-up` or `step-down` an invalid control doesn't match `:user-invalid`. The conformance test steps.html: "A step sets the control's user validity"
    fails for this reason.

Of the conformance tests that fail with the polyfill, differences 1, 5, 9, 13, and 14 are limits of script, and 8 and 12
are gaps in the polyfill. None is a bug in what the polyfill does implement.

## Notes for browser engines

- **Every command is a call the engine already has:** `writeText()`, `share()`, `requestFullscreen()`,
  `exitFullscreen()`, the printing steps, `play()`, `pause()`, `muted`, `showPicker()`, `stepUp()`, `stepDown()`, and the `open` attribute.
  Openable elements are the exception: they need a new attribute and state. The rest of the new code is the
  keyword table, the validity rules, and the step that picks the call.
- **Activation** comes from the button's own activation behavior, so the checks those calls already make for
  transient activation pass when, and only when, the user activated the button.
