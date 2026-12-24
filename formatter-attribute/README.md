# The `formatter` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `formatter` attribute on `<input>`, `<select>`, and `<textarea>` elements, and on custom elements that opt in,
formats the value when the form is submitted. `{value}` stands for the control's value:

```html
<input type="tel" name="areaCode" maxlength="3" pattern="[0-9]{3}" formatter="({value})">
<!-- the user types 206; the form submits areaCode=(206) -->
```

- The user sees and edits the plain value, and `input.value` still returns it.
- Validation, such as `pattern` and `required`, checks the plain value.
- An empty value isn't formatted, so a blank field submits `areaCode=`, not `areaCode=()`.
- `{{` and `}}` are literal braces, so `formatter="{{{value}}}"` gives `{206}`.
- A placeholder can change the value first: `{value:trim:upper}` and `{value:pad(6)}`. The four transformations are
  `upper`, `lower`, `trim`, and `pad`, applied in the order written.
- `input.formattedValue` is read-only and returns what would be sent, so `(206)`, or an empty string for a blank field.
- Hidden inputs and `<textarea>` are formatted too. A form-associated custom element is formatted when its class has
  `static formattable = true`.
- A mistyped placeholder, such as `{vlaue}`, is replaced with nothing and reported in the console.
- Form history and autofill keep what the user typed, never the formatted value.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=formatter-attribute), and the [patch file](patch/formatter-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 38 automated checks read NOT SUPPORTED, the 4 checks of behavior the feature mustn't change read UNCHANGED, and the 8 checks by eye are disabled. |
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
