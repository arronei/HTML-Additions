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
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 20 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 16 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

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
