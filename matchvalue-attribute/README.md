# The `matchvalue` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `matchvalue` attribute on `<input>` elements names another control by its ID. The control with the attribute is
invalid until its value equals the other control's value, which gives "confirm password" and "confirm email" fields
built-in validation:

```html
<input type="password" id="pw" name="password" autocomplete="new-password">
<input type="password" matchvalue="pw" autocomplete="new-password">
<!-- the second field is :invalid, and the form won't submit, until both values are equal -->
```

- A mismatch sets the new `validity.valueMismatch` flag and shows a default message, such as "Please enter the same
  value again." A browser may name the other field in it, from its label.
- A read-only or disabled first field is still compared, so "type the project name to confirm" works.
- The comparison is exact. Ignoring capitals, and more kinds of control (number, date, textarea, custom elements),
  are in the spec's For later section.
- Every difference counts, so an empty confirmation field next to a filled-in password is invalid without `required`.
- Validity is live: changing either field updates the other's `:invalid` state at once.
- It applies to the types that `pattern` applies to: text, search, tel, url, email, and password.
- `matchValueElement` sets the other control from script, like `commandForElement`.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=matchvalue-attribute), and the [patch file](patch/matchvalue-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 26 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 7 checks by eye are disabled. |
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
