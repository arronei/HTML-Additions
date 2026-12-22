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
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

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
