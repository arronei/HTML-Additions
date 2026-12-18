# The `relation` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `relation` attribute on `<input type="checkbox">` relates checkboxes that share a `name`, the same way radio
buttons are grouped.

```html
<!-- parent: one checkbox controls the rest of its group -->
<input type="checkbox" name="toppings" value="all" relation="parent"> All toppings
<input type="checkbox" name="toppings" value="cheese"> Cheese
<input type="checkbox" name="toppings" value="olives"> Olives

<!-- mirror: every mirrored checkbox in the group changes together -->
<input type="checkbox" name="newsletter" value="yes" relation="mirror"> Email me the newsletter
<input type="checkbox" name="newsletter" value="yes" relation="mirror"> Newsletter
```

- **`parent`** goes on one checkbox in the group. It's unchecked when no other checkbox in the group is checked,
  indeterminate when some are, and checked when all are. Clicking it checks or unchecks all of them. It skips
  disabled children: it doesn't change them, and they don't count toward its state.
- **`mirror`** goes on every checkbox that should follow the others. Checking one checks them all.
- The group is every checkbox with the same `name` in the same form, like a radio button group.
- A click fires `input` and `change` at the clicked checkbox, and then at every other checkbox it checked or
  unchecked, so listeners on the individual checkboxes keep working.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 26 automated checks read NOT SUPPORTED, the 4 checks of behavior the feature mustn't change read UNCHANGED, and the 7 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

To regenerate the spec's images, run `node tools/relation-screenshots.mjs` from the repository root.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
