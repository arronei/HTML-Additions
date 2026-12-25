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
- **The keyboard** stays in the filter: the arrow keys move a highlight, and Enter picks. An option is highlighted only while the user is in the filter. Typing on the closed select opens the picker with the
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
| [demo/](demo/) | The [native demo (no polyfill)](demo/index.html): checks a browser's own implementation. |
| [tests/](tests/) | Conformance tests for browsers, and [what they cover](tests/REQUIREMENTS.md). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=filterable-select), and the [patch file](patch/filterable-select.patch). It builds on the [clearable attribute](../clearable-attribute/patch/) patch. |

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Filterable select](https://github.com/arronei/HTML-Additions/tree/main/filterable-select) by Arron Eicholz
