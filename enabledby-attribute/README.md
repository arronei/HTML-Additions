# The `enabledby` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `enabledby` attribute names the control that an element depends on. Until that control is on, the element is
dormant: it's hidden, and the form controls in it are disabled, so they aren't submitted and their `required`
attributes don't block the form.

```html
<label><input type="checkbox" id="ship-elsewhere"> Ship to a different address</label>
<fieldset enabledby="ship-elsewhere">
  <legend>Shipping address</legend>
  <label>Street <input name="ship-street" required></label>
</fieldset>
```

- **What counts as on** depends on the control it names. A checkbox or radio button is on when it's checked, an
  `<option>` when it's selected, and any other input, select, or textarea when its value isn't empty. A disabled or
  dormant control is off, so nesting one dependent section in another needs both to be on.
- **Any element** can have it: a `<fieldset>`, a single `<input>`, or a `<p>` with a hint.
- **`:dormant`** matches a dormant element. The user agent's style sheet hides it with `display: none`, which authors
  can override to show the section greyed out instead. Its controls stay disabled either way.
- **Focus** moves to the controlling element if the focused field becomes dormant.
- **`dormantchange`** fires at the element when it turns on or off, with `oldState` and `newState` of `dormant` or
  `enabled`, so script can react without watching the control.
- **Typed values are kept** while a section is dormant, and aren't submitted. A condition on typed text follows each
  keystroke. An id that matches nothing leaves the section dormant.
- **For later**: the opposite condition (`disabledby`), and other things that can switch a section on, such as an open
  `<details>`.
- **`element.enabledBy`** reflects the attribute, and **`element.enabledByElement`** returns or sets the controlling
  element.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=enabledby-attribute), and the [patch file](patch/enabledby-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 30 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 9 checks by eye are disabled. |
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
