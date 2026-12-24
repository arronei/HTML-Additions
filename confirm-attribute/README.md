# The `confirm` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `confirm` attribute on buttons and links asks the user to confirm, in a modal prompt, before the element's action
runs:

```html
<form action="/files/report.pdf/delete" method="post">
  <button confirm="Delete report.pdf? You can't undo this.">Delete</button>
</form>
<!-- clicking Delete shows the question with Cancel and Delete; the form is submitted only on Delete -->
```

- It works on submit and reset buttons, buttons with `commandfor` or `popovertarget`, `<input type=submit|image|reset|button>`,
  and `<a href>` and `<area href>`. The action waits; the `click` event doesn't, so canceling `click` skips the prompt.
- On a submit button, the prompt shows after constraint validation and before the `submit` event.
- The confirm button repeats the element's label, such as "Delete". Focus starts on Cancel, and <kbd>Esc</kbd> declines.
- The element fires `confirm` or `decline` when the user answers, so a plain `type=button` can use it too.
- `button.confirmMessage` reflects the attribute. It isn't `button.confirm`, so `onclick="return confirm('…')"` still
  works.
- Authors style the prompt with `::confirm` and `::confirm::backdrop`.
- If the attribute is removed or the element is disabled while its prompt is open, the prompt closes as declined.
- A link opened in a new tab or window (modifier key, middle click, context menu) asks first in the page the link is
  in, and opens only after the user confirms.
- `click()` and `requestSubmit(button)` ask too; `form.submit()` doesn't.
- Left for later, each with a sketch in the spec: styling the message and the buttons, author labels for the buttons
  (such as "Keep editing"), and choosing which button starts with focus.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=confirm-attribute), and the [patch file](patch/confirm-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 12 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 8 checks by eye are disabled. |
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
