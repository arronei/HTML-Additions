# Select multiple

**Stage 0: Proposal.** [What the stages mean](../process/)

Chips, a remove button, and a "+2" for a customizable `<select multiple size="1">`, all inside the select.

```html
<select multiple size="1">
  <button><selectedcontent></selectedcontent></button>
  <selectedcontent multipletemplate="chip"></selectedcontent>
  <option selected>Apple</option>
  <option selected>Banana</option>
  <option>Fig</option>
</select>

<template id="chip">
  <slot></slot>
  <button type="button" command="deselect" aria-label="Remove">×</button>
</template>
```

![The select, closed and open. Closed, it shows two chips and +2. Open, the picker starts with all four chips, each with a × button, and has the options below.](spec/images/intro.png)

- **`multipletemplate`** on `<selectedcontent>` holds the ID of a `<template>`. Each selected item is shown in a copy of it, with the
  item's contents in place of the `<slot>`.
- **`command="deselect"`** on a button in the template removes its item. It needs no `commandfor`, fires `input` and `change`, keeps the
  picker open, and moves the focus to the next item's button. The button of a disabled option is disabled too.
- **The picker opens with the focus on an option**, as selects do today, and not on the first remove button.
- **`selectedcontent::overflow-count`** shows how many selected items don't fit in the select's button. It is `"+" counter(overflow)`
  by default, and authors can use other words.
- **The count opens the full list.** It is part of the select's button, so a click on it opens the picker, and the list with the remove
  buttons is in there.
- **The remove buttons are in the picker**, not in the select's button, because HTML makes that button and everything in it inert.
- In script, `selectedcontent.multipleTemplateElement = template` connects a template that has no ID.

It builds on base appearance for `<select multiple size="1">`, which is
[still a pull request](https://github.com/whatwg/html/pull/12069) for HTML.

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [polyfill/](polyfill/) | A polyfill and the [polyfill demo](polyfill/demo.html). |
| [demo/](demo/) | The [native demo](demo/index.html), with no polyfill: checks a browser's own implementation. |
| [tests/](tests/) | Conformance tests for browsers, and [what they cover](tests/REQUIREMENTS.md). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=select-multiple), and the [patch file](patch/select-multiple.patch). |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
