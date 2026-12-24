# Related checkboxes: the `relationfor` and `mirror` attributes

**Stage 0: Proposal.** [What the stages mean](../process/)

Two attributes on `<input type="checkbox">` relate checkboxes that share a `name`, the same way radio buttons are
grouped. (The folder keeps the name of the earlier single `relation` attribute, which the spec records under Alternate
proposals.)

```html
<!-- relationfor: one checkbox is the parent for a group -->
<input type="checkbox" name="toppings" value="all" relationfor="toppings"> All toppings
<input type="checkbox" name="toppings" value="cheese"> Cheese
<input type="checkbox" name="toppings" value="olives"> Olives

<!-- nesting: "All toppings" sits in the food group and is the parent for the toppings group -->
<input type="checkbox" name="food" relationfor="food"> All food
<input type="checkbox" name="food" relationfor="toppings"> All toppings
<input type="checkbox" name="toppings" value="cheese"> Cheese
<input type="checkbox" name="food" value="drinks"> Drinks

<!-- mirror: every mirrored checkbox with the name changes together -->
<input type="checkbox" name="newsletter" value="yes" mirror> Email me the newsletter
<input type="checkbox" name="newsletter" value="yes" mirror> Newsletter
```

- **`relationfor`** names the group a checkbox is the parent for. `name` is always the group a checkbox sits in. The
  parent is unchecked when no child is checked, indeterminate when some are, and checked when all are. Clicking it
  checks or unchecks all of them. It skips disabled children: it doesn't change them, and they don't count toward its
  state.
- A parent can be a child of another parent, to any depth. A change at the bottom updates every parent above it, and a
  click at the top reaches every checkbox below it.
- **`mirror`** goes on every checkbox that should follow the others, disabled ones included. Checking one checks them
  all. Copies that start out different take the value of the first one in the document.
- The group is every checkbox with the same `name` in the same form, like a radio button group.
- A click fires `input` and `change` at the clicked checkbox, and then at every other checkbox whose state it changed,
  including a parent that only became or stopped being indeterminate.
- Assistive technology is told the parent's mixed state, and that the parent controls its children.
- Left for later, with a sketch in the spec: a property on those events that names the checkbox the user clicked.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=relation-attribute), and the [patch file](patch/relation-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 41 automated checks read NOT SUPPORTED, the 4 checks of behavior the feature mustn't change read UNCHANGED, and the 10 checks by eye are disabled. |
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
