# Openable attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

`openable` lets any element be opened and closed in place by a button anywhere on the page, without script. It is for what
`<details>` can't do: extra table rows, a submenu beside a link, or a panel whose button is somewhere else.

```html
<table>
  <tr><th>Orders <td>128 <td><button commandfor="more" command="toggle">More</button>
  <tbody id="more" openable>
    <tr><th>Returned <td>3 <td>
    <tr><th>Canceled <td>5 <td>
  </tbody>
</table>
```

- **Closed by default.** An `open` attribute opens the element. It is the current state, as on `<details>`, so the page can set it, read it, and
  style it, and an open element matches `:open`.
- **The commands are the ones for `<details>`:** `toggle`, `open`, and `close`, from [More built-in commands](../builtin-commands/). A closing button can
  be inside the element.
- **One open at a time:** elements with the same `openablegroup` close each other.
- **Links open it.** A link to anything inside a closed element opens it. With `hidden="until-found"` as well, find-in-page does too, every time.
- **Events:** `beforetoggle`, which can stop it from opening, and `toggle`.
- **Focus:** something inside with `autofocus` gets focus on opening. When an element that has focus inside closes, focus goes back to the button that
  opened it.
- **Assistive technology** hears whether the button is expanded or collapsed, with no ARIA attributes.
- In script: `openOpenable()`, `closeOpenable()`, and `toggleOpenable()`.

It builds on Open UI's early draft of an [Openable API](https://open-ui.org/components/openable.explainer/), and fills in what that leaves open. The spec
[compares the two](https://arronei.github.io/HTML-Additions/openable-attribute/spec/#relation-to-open-ui), and says
[when to use this, `<details>`, a popover, or a dialog](https://arronei.github.io/HTML-Additions/openable-attribute/spec/#which-to-use).

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working polyfill, the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in web-platform-tests format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=openable-attribute), and the [patch file](patch/openable-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 18 automated checks read NOT SUPPORTED, the check of behavior the feature mustn't change reads UNCHANGED, and the 5 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Openable attribute](https://github.com/arronei/HTML-Additions/tree/main/openable-attribute) by Arron Eicholz
