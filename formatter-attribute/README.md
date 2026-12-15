# The `formatter` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `formatter` attribute on `<input>` and `<select>` elements formats the value when the form is submitted.
`{value}` stands for the control's value:

```html
<input type="tel" name="areaCode" maxlength="3" pattern="[0-9]{3}" formatter="({value})">
<!-- the user types 206; the form submits areaCode=(206) -->
```

- The user sees and edits the plain value, and `input.value` still returns it.
- Validation, such as `pattern` and `required`, checks the plain value.
- An empty value isn't formatted, so a blank field submits `areaCode=`, not `areaCode=()`.
- `{{` and `}}` are literal braces, so `formatter="{{{value}}}"` gives `{206}`.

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
