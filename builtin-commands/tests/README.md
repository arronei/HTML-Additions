# Built-in commands: tests

Conformance tests for the [More Built-in Commands spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Tests that need user activation click the button with `testdriver.js`.

| Test | What it checks |
| --- | --- |
| [copy-text.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/copy-text.html) | `copy-text` copies an element's rendered text, a control's value, a select's selected labels, and a button's own value. It doesn't copy passwords, inputs without text, or empty text, nor without user activation or when the `command` event is canceled. |
| [details.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/details.html) | `toggle`, `open`, and `close` on `<details>`, the `toggle` event, named groups, and that `close` still closes dialogs. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/events.html) | Which targets each command is valid for, the `command` event's `command`, `source`, and flags, canceling it, disabled buttons, and submit buttons. |
| [fullscreen.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/fullscreen.html) | `toggle-fullscreen`, `request-fullscreen`, and `exit-fullscreen`, and that a click from script doesn't enter fullscreen. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/idl.html) | `button.command` returns each new keyword in lowercase, still returns `""` for other keywords, and keeps the existing and custom commands. |
| [media.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/media.html) | `play-pause`, `play`, `pause`, and `toggle-muted`, including playing an unmuted element after a real click. |

With the polyfill, the runner passes 48 of 52 subtests. The 4 in `fullscreen.html` report `PRECONDITION_FAILED`:
headless Chrome refuses every fullscreen request, even a direct `requestFullscreen()` from a real click, so the file
checks that first and skips its tests.

## Manual checks

`share` and `print` open the system's share sheet and print dialog, which automation can't inspect. Check them by
hand with [the demo](../polyfill/demo.html):

- **Share this section** opens the share sheet with the page's URL ending in `#share-section` and the page's title.
  Where there is no share sheet, the link is copied instead.
- **Share the spec link** shares the spec's URL with the text "The spec".
- **Print this page** opens the print dialog for the whole page.
- **Toggle fullscreen** shows the blue box fullscreen and outlines the button while it is.
