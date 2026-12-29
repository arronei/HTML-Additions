# Toasts

**Stage 0: Proposal.** [What the stages mean](../process/)

A `toast` keyword for the `popover` attribute makes a popover a toast: a short message that appears, stays long enough
to be read, and goes away by itself.

```html
<div id="sent" popover="toast">Message sent</div>

<div id="moved" popover="toast">
  3 files moved to Trash
  <button id="undo">Undo</button>
  <button command="hide-popover" commandfor="moved">Close</button>
</div>
```

- The browser stacks the toasts of a page at its edge, above everything else, even a modal dialog. When there is no room
  for another, it waits for its turn.
- A page can move the stack or change the space in it by styling its box, `::toasts`.
- The browser announces each toast to assistive technologies, and showing one never moves the focus.
- The browser decides how long a toast stays, from the length of its text and the user's own settings. The clock stops
  while the user points at a toast, focuses it, or is in another window, and starts again when the text changes in more than its digits.
- Every toast goes away. One with a button or a link in it should stay longer, and one place in the stack is kept free for
  messages without any.
- The text of a toast that timed out can still be read afterwards, in the browser's own interface.
- In a browser without this feature, the message still appears, and stays until the page hides it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A JavaScript implementation, with the [polyfill demo](polyfill/demo.html) and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in web-platform-tests format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=toasts), and the [patch file](patch/toasts.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 21 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 16 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Toasts](https://github.com/arronei/HTML-Additions/tree/main/toasts) by Arron Eicholz
