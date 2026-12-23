# Pending forms

**Stage 0: Proposal.** [What the stages mean](../process/)

A form knows when it is being submitted, and can refuse to be submitted twice:

```html
<form action="/orders" method="post" singlesubmit>
  …
  <button>Place order</button>
</form>

<style>
  form:submitting { opacity: 0.6; }
  button:submitting { cursor: progress; }
</style>
```

- `singlesubmit` makes the form ignore new submissions until the current one is over, so a double click doesn't order
  twice. It is opt-in: forms without it work as they do today. `singlesubmit="10s"` lets the user try again after ten
  seconds.
- A user who waits and presses again sees a message from the browser, such as "This form is still being sent." A double
  click shows nothing.
- `:submitting` matches the form and the button that was pressed for as long as the submission lasts, on any form.
  `form.submitting` tells script the same.
- The browser ends the state itself: when the next page arrives, the user presses Stop, the response is a download, or
  the page comes back from the back/forward cache. No button is left disabled.
- Buttons stay focusable and are never really disabled.
- A form that script submits takes part with `event.waitUntil(promise)` in its `submit` listener.
- Servers still need their own check for repeated requests.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A JavaScript implementation, with a [demo](polyfill/demo.html) and its own tests. |
| [tests/](tests/) | Conformance tests in web-platform-tests format. |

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
