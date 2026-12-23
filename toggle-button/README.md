# Toggle buttons

**Stage 0: Proposal.** [What the stages mean](../process/) First draft: the spec is written, and the polyfill, demo,
and tests come after the open design choices are settled.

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
- A `change` event fires after each activation. Calling `preventDefault()` on the `click` keeps the state as it was.
- It is not submitted with a form. Use a checkbox or a switch for that.
- Write `type="button"` in a form: a browser without support would otherwise submit the form.

## What about switches?

On/off switches are not part of this proposal, because standards groups are already adding them:
[`<input type="checkbox" switch>`](https://github.com/whatwg/html/pull/9546) has shipped in Safari since 17.4 and is
behind a flag in Chrome. Toggle buttons have only
[Open UI's press button explainer](https://open-ui.org/components/press-button.explainer/), which isn't active.

## Files

- [`spec/`](spec/): the spec. Build it with `bikeshed spec spec/index.bs spec/index.html`.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
