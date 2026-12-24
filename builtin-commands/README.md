# More built-in commands

**Stage 0: Proposal.** [What the stages mean](../process/)

New keywords for the `command` attribute on `<button>`, so buttons can copy, share, go fullscreen, print, control
media, open and close `<details>` and openable elements, show pickers, and step numbers and dates without script:

```html
<pre id="install">npm install html-additions</pre>
<button commandfor="install" command="copy">Copy</button>

<video id="talk" src="talk.mp4"></video>
<button commandfor="talk" command="play-pause">Play</button>
<button commandfor="talk" command="mute">Mute</button>
<button commandfor="talk" command="fullscreen">Fullscreen</button>

<details id="faq-1"><summary>Is it free?</summary>Yes.</details>
<button commandfor="faq-1" command="toggle">Show the answer</button>

<input id="qty" type="number" value="1" min="1">
<button commandfor="qty" command="step-up">+</button>
```

| Keywords | Target | What they do |
| --- | --- | --- |
| `copy` | Any element | Copies a control's value, an element's rendered text, or the button's own `value` when it targets itself. Never a password. |
| `share` | Any element, or none | Shares a link to the target: a link's own URL, or the page's URL with the target's `id` as the fragment. Copies the link where there's no share sheet. |
| `fullscreen`, `request-fullscreen`, `exit-fullscreen` | Any element | Shows the target fullscreen, or leaves fullscreen. `exit-fullscreen` and `fullscreen` also leave fullscreen when an element inside the target is the one that is fullscreen. |
| `print` | Any element, or none | Prints the page, or an `<iframe>`'s document. |
| `play-pause`, `play`, `pause`, `mute` | `<video>`, `<audio>` | Plays, pauses, mutes, and unmutes. |
| `toggle`, `open`, `close` | `<details>` | Opens and closes it. `close` still closes dialogs too. |
| `show-picker` | `<input>`, `<select>` | Shows the control's picker, such as a calendar or the file dialog, as `showPicker()` does. |
| `step-up`, `step-down` | `<input>` with steps, such as numbers, ranges, dates, and times | Moves the value by one step, or by the number of steps in the button's `value`, and fires `input` and `change`. |
| `toggle-openable`, `open-openable`, `close-openable` | Elements with an `openable` attribute | Opens and closes the element in place. |

- The commands are the ones the Open UI community group lists for future commands. Three have shorter names here:
  `copy`, `fullscreen`, and `mute` for Open UI's `copy-text`, `toggle-fullscreen`, and `toggle-muted`.
- `<button command="print">` and `<button command="share">` need no `commandfor`: they act on the page.
- After a successful copy, a `copied` event fires at the button and bubbles, so a page can show "Copied".
- Whether the `<details>` commands should name the element (`toggle-details`) is an open issue.
- The `openable` attribute comes from an early [Open UI draft](https://open-ui.org/components/openable.explainer) that
  no browser has. The spec defines only what the three commands need, and follows the draft if it changes.
- Sharing a file and copying rich text are sketched in the spec's "For later" section.
- Each command fires the `command` event first, which the page can cancel.
- Each command needs the same user activation as the script it replaces, so `button.click()` from script can't copy
  or go fullscreen.
- Buttons for toggles expose their state, such as expanded or pressed, without ARIA attributes from the author.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=builtin-commands), and the [patch file](patch/builtin-commands.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 15 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 17 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
