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
- **`element.enabledBy`** reflects the attribute, and **`element.enabledByElement`** returns or sets the controlling
  element.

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
