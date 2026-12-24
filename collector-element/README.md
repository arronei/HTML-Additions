# The `<collector>` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<collector>` element combines the `<input>` and `<select>` elements inside it into one submitted value.
Its `formatter` attribute says how, with each `{identifier}` replaced by the value of the control with that `name`:

```html
<label for="phone">Phone number</label>
<collector id="phone" name="phone" formatter="({areaCode}) {centralOfficeCode}-{lineNumber}" required>
  (<input type="tel" name="areaCode" maxlength="3">)
  <input type="tel" name="centralOfficeCode" maxlength="3"> -
  <input type="tel" name="lineNumber" maxlength="4">
</collector>
<!-- submits phone=(206) 555-0123 -->
```

- The collector submits one entry under its own `name`. The controls it collects aren't submitted on their own.
- It is validated as a whole. It's invalid while the formatter is only partly filled in, or while any piece is
  invalid, and it shows one error message for the whole value.
- `{{` and `}}` are literal braces, so `formatter="{{{areaCode}}}"` gives `{206}`.
- A collector that's left entirely blank has an empty value, not `() -`.
- Add `linked` to the collector and its fields are edited as one: the cursor moves on when a field fills, a pasted
  value spreads across the fields, and Backspace crosses between them, as in
  [linked form controls](../linked-form-controls/). It is off by default.
- A placeholder that matches no control adds nothing, and the browser reports it in the developer console.
- A field's own `formatter` attribute is ignored inside a collector; the collector's formatter shapes the value.
- With validation skipped, a partly filled collector submits what it has, such as `(206) -`, so a draft keeps it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=collector-element), and the [patch file](patch/collector-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the element isn't supported; 36 automated checks read NOT SUPPORTED, the 3 checks of behavior the element mustn't change read UNCHANGED, 1 can't run without `computedRole`, and the 5 checks by eye are disabled. |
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
