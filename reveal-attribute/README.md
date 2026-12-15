# The `reveal` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `reveal` attribute on `<input type="password">` asks the browser for a button that shows and hides the password.

```html
<label>Password <input type="password" name="password" autocomplete="current-password" reveal></label>
```

- The field stays a password field while the value shows. Password managers still recognize it, and spell checkers
  and input methods still leave it alone, unlike switching `type` to `text`.
- The browser hides the value again when the field loses focus, when the form is submitted, when the page is
  hidden, and when the value changes other than by the user typing.
- A value the browser filled in, such as from a password manager, can't be revealed until the user edits it.
- `input.revealed` reads the state. Script can set it to `true` only in response to the user, such as from a
  "Show password" checkbox, and can always set it to `false`. The `beforetoggle` and `toggle` events say when it
  changes.
- `input::reveal` styles the button, and `input:revealed` matches while the value shows.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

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
