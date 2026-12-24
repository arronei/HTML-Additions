# Filterable select

**Stage 0: Proposal.** [What the stages mean](../process/)

A `<selectfilter>` element: a text field in the picker of a customizable `<select>` that leaves out the options that don't match.

```html
<label for="country">Ship to</label>
<select id="country" name="country">
  <button><selectedcontent></selectedcontent></button>
  <selectfilter placeholder="Filter countries"></selectfilter>
  <option value="ca">Canada</option>
  <option value="fr">France</option>
  <option value="tz">Tanzania, United Republic of</option>
</select>

<style>
  select, ::picker(select) { appearance: base-select; }
</style>
```

![A Ship to select with its picker open. The filter has the text united, and four countries match it. The first one is highlighted.](spec/images/intro.png)

- **The HTML parser doesn't change**, and a browser without the element shows a select that works, with all of its options. That is the
  difference from an `<input>` in the select, which is Option B in
  [Open UI's explainer](https://open-ui.org/components/filterable-select.explainer/).
- **`matchtype`** is `contains`, the default, or `starts-with`.
- **`minlength`** is how many characters it takes to filter, for really long lists.
- **The keyboard** stays in the filter: the arrow keys move a highlight, and Enter picks. Typing on the closed select opens the picker with the
  text in the filter.
- **`beforefilter`** fires at the filter before the options are compared. A page can cancel it to match in its own way, or to get options from a server.
- **`:filtered`**, **`:active-option`**, and **`select::no-matches`** style what is left out, what is highlighted, and the browser's "No matches".
- **It works only with base appearance**, on the select and its picker. Other selects have nowhere to put a text field.
- The filter isn't submitted, and its events don't reach the select, so a page's `input` and `change` listeners hear only about choices.

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [polyfill/](polyfill/) | A polyfill and the [polyfill demo](polyfill/demo.html). |
| [demo/](demo/) | The [native demo](demo/index.html), with no polyfill: checks a browser's own implementation. |
| [tests/](tests/) | Conformance tests for browsers, and [what they cover](tests/REQUIREMENTS.md). |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
