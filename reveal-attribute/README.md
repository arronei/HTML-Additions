# The `reveal` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `reveal` attribute on `<input type="password">` asks the browser for a button that shows and hides the password.
On an ordinary text field it also masks the value, for one-time codes and security answers.

```html
<label>Password <input type="password" name="password" autocomplete="current-password" reveal></label>
<label>Recovery code <input name="code" inputmode="numeric" autocomplete="one-time-code" reveal></label>
```

- The field stays a password field while the value shows. Password managers still recognize it, and spell checkers
  and input methods still leave it alone, unlike switching `type` to `text`.
- The browser hides the value again when the field loses focus, when the form is submitted, when the page is
  hidden, and when the value changes other than by the user typing.
- A value the browser filled in, such as from a password manager, can't be revealed until the user edits it.
- `input.revealed` reads the state. Script can set it to `true` only in response to the user, such as from a
  "Show password" checkbox, and can always set it to `false`. The `beforereveal` and `reveal` events say when it
  changes.
- `input::reveal` styles the button, and `input:revealed` matches while the value shows.
- `reveal` on a text, search, tel, url, or email field makes it a masked text field: the value shows as dots until the
  user reveals it, the field keeps its type, and copying is blocked as for a password. Masking belongs to the field,
  and no CSS can switch it off.
- The new CSS property `masked-character: auto | disc | circle | square | star | heart | <string>` picks the character
  drawn for each hidden character. It has no value that shows the text.
- The button is a tab stop of its own, straight after the field. A refused `revealed = true` does nothing and warns in
  the console.
- A browser may still draw its own button on a password field without the attribute, as Edge does;
  `input::reveal { display: none }` hides it everywhere.

The Chromium patch in [patch/](patch/) predates masked text fields, `masked-character`, the tab stop, and the console
warning.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=reveal-attribute), and the [patch file](patch/reveal-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 25 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 17 checks by eye are disabled. The checks that reveal a value run when you press "Run the checks that need a click". It covers password fields, masked text fields, `masked-character`, the tab stop, the console warning, and a browser's own button. |
| [Polyfill demo](polyfill/demo.html) | See the spec's examples working in any browser, on the polyfill. |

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
