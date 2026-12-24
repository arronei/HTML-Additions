# Fielderror element

**Stage 0: Proposal.** [What the stages mean](../process/)

A `<fielderror>` element that shows a form control's validation message in the page, next to the field, in place of the
browser's bubble and without script:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" required>
<fielderror for="email" match="valueMissing">Enter your email address so we can send the receipt.</fielderror>
<fielderror for="email"></fielderror>
```

- `for` names the control, as on `<label>`. The element is hidden until that control has a problem to report: after
  the user changes the field and leaves it, after a submission, or after `reportValidity()`. It hides again as soon as the
  value is valid.
- An empty `<fielderror>` shows the browser's own message, in the browser's language, including one set with
  `setCustomValidity()`. A `<fielderror>` with contents shows those.
- `match` limits an element to some kinds of problem, named as in `ValidityState`: `valueMissing`, `typeMismatch`,
  `tooShort`, and so on. The first element that matches is the one that shows.
- The browser shows no bubble for a control whose `<fielderror>` is showing. If the `<fielderror>` is hidden by the author, the bubble
  comes back.
- The message becomes part of the control's accessible description, and the control is exposed as invalid.
- `:reported` matches the elements that are showing.

Errors that only the server can find, and a list of all of a form's problems, are ideas for later in the spec.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A JavaScript implementation, with the [polyfill demo](polyfill/demo.html) and its own tests. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=fielderror-element), and the [patch file](patch/fielderror-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 18 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 12 checks by eye are disabled. |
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
