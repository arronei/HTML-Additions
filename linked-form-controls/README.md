# Linked form controls: the `link` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `link` attribute lets text-entry `<input>` and `<select>` elements that hold pieces of one value, such as a
phone number, a one-time code, or a card number, work as a unit without script:

```html
<input type="tel" name="phoneNumber" maxlength="3" link="phone">
<input type="tel" name="phoneNumber" maxlength="3" link="phone">
<input type="tel" name="phoneNumber" maxlength="4" link="phone">
```

- Controls with the same `link` value are one group, in tree order, like a radio button group: the same tree and
  the same form. They need no IDs.
- Focus moves to the next control when one fills. Browsers must give users a setting that turns this off.
- Delete at the end of a box removes the start of the next box and leaves the caret where it is, as in one field.
  Backspace at the start of a box moves back and deletes there.
- Left for later, each with a sketch in the spec: dropping formatting characters pasted into letter groups, more
  kinds of control, validating the whole joined value, and an author's switch for automatic advance.
- Backspace, Delete, word deletion, the arrow keys, pasting, and autofill all work across the controls. Home and
  End stay inside the field.
- When every text control in a group has `inputmode="numeric"`, pasted text keeps only its digits, so
  `(555) 123-4567` fills `555`, `123`, and `4567`.
- A [collector element](../collector-element/) with the `linked` attribute makes the fields it collects a group
  without a `link` attribute on each.
- Linked controls that share a `name` submit one joined entry: `phoneNumber=5551234567`. Nothing goes between the
  pieces; for `555-123-4567` or `(555) 123-4567`, use the [collector element](../collector-element/) and its
  `formatter`.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior script can see and checks by eye for typing, pasting, and picking. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=linked-form-controls), and the [patch file](patch/linked-form-controls.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 16 automated checks read NOT SUPPORTED, the 6 checks of behavior the feature mustn't change read UNCHANGED, and the 15 checks by eye are disabled. |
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
