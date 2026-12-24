# Toggle buttons

**Stage 0: Proposal.** [What the stages mean](../process/)

`toggle` on a `<button>` makes it stay pressed until it is activated again, such as Bold in an editor or Mute in a
call. `pressed` holds the state.

```html
<button type="button" toggle>Mute</button>
<button type="button" toggle pressed>Show line numbers</button>
```

- Today this takes `aria-pressed` and script that flips it on every click. Here the browser changes the state, shows
  it, and exposes it to assistive technology.
- `pressed` is the current state, like `open` on `<details>`, so `button[pressed]` styles it. `pressed="mixed"` is for a
  button that is partly on, such as Bold when only some of the selected text is bold.
- `input` and `change` fire after each activation, as on a checkbox. Calling `preventDefault()` on the `click` keeps the state as it was.
- `togglegroup="align"` on several buttons makes a group where pressing one releases the others. Activating the pressed
  one releases it too, so a group can be empty. Each button is its own tab stop.
- With a `name`, a pressed button is submitted with its form, like a checked checkbox: `name=value`, or `name=on` without
  a `value`. Resetting the form brings back the state from before the user's first change.
- A button with a built-in command, such as one that opens a popover, doesn't toggle by itself. Having it follow what it
  controls is described for later.
- Write `type="button"` in a form: a browser without support would otherwise submit the form.

## What about switches?

On/off switches are not part of this proposal. [Switch element](../switch-element/) is a separate one, and standards groups
are already adding a switch of their own:
[`<input type="checkbox" switch>`](https://github.com/whatwg/html/pull/9546) has shipped in Safari since 17.4 and is
behind a flag in Chrome. Toggle buttons have only
[Open UI's press button explainer](https://open-ui.org/components/press-button.explainer/), which isn't active.

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working polyfill, the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests for browsers, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=toggle-button), and the [patch file](patch/toggle-button.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 24 automated checks read NOT SUPPORTED, the 4 checks of behavior the feature mustn't change read UNCHANGED, and the 11 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
