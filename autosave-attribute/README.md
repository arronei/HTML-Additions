# The `autosave` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `autosave` attribute on a `<form>` keeps a draft of what the user typed, and restores it the next time the form
is shown: after a reload, a crash, or closing the tab.

```html
<form action="/order" method="post" autosave="checkout">
  <input name="name">                           <!-- saved -->
  <input name="card" autocomplete="cc-number">  <!-- never saved -->
</form>
```

- Forms with the same name share a draft on any page of the site. An empty `autosave` keeps a draft for the page.
- Passwords, hidden and file inputs, payment card fields, one-time codes, and controls with `autocomplete="off"` are
  never saved. Only controls the user changed are.
- A cancelable `restore` event fires at the form before the draft is restored, then `input` and `change` fire at each
  restored control.
- `onrestore` is an event handler attribute on every element, like `onreset`.
- A field whose value from the server has changed since the draft was saved keeps the server's new value; the rest
  of the draft is still restored.
- A field that script adds to the form later gets its saved value when it joins, unless script or the user has set
  it by then.
- When the user goes back to a page, the draft wins over the older values that the browser keeps in session history.
  Nothing replaces what the user has typed since the page loaded.
- Forms inside web components (shadow trees) are saved and restored like any other form.
- Drafts come back without a question. A browser may show its own notice with a way to discard the draft.
- Two tabs with the same form write one draft, and the last save wins.
- Left for later, each with a sketch in the spec: a shorter lifetime chosen by the author, and custom elements.
- The draft is cleared when the form is submitted and the response isn't an error, when it's reset, when
  `form.clearDraft()` is called, when it expires, and when the site's data is cleared.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't do. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=autosave-attribute), and the [patch file](patch/autosave-attribute.patch). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 34 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 8 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the checkout example working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `autosave` attribute](https://github.com/arronei/HTML-Additions/tree/main/autosave-attribute) by Arron Eicholz
