# Fielderror element

**Stage 0: Proposal.** [What the stages mean](../process/)

A `<fielderror>` element that shows a form control's validation message in the page, next to the field, in place of the
browser's bubble and without script:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" required>
<fielderror for="email" match="valueMissing">Enter your email address so we can send the receipt.</fielderror>
<fielderror for="email"></fielderror>
```

- `for` names the control, as on `<label>`. The element is hidden until that control has a problem to report: after
  the user changes the field and leaves it, after a submission, or after `reportValidity()`. It hides again as soon as the
  value is valid.
- An empty `<fielderror>` shows the browser's own message, in the browser's language, including one set with
  `setCustomValidity()`. A `<fielderror>` with contents shows those.
- `match` limits an element to some kinds of problem, named as in `ValidityState`: `valueMissing`, `typeMismatch`,
  `tooShort`, and so on. The first element that matches is the one that shows.
- The browser shows no bubble for a control whose `<fielderror>` is showing. If the `<fielderror>` is hidden by the author, the bubble
  comes back.
- The message becomes part of the control's accessible description, and the control is exposed as invalid.
- `:reported` matches the elements that are showing.

Errors that only the server can find, and a list of all of a form's problems, are ideas for later in the spec.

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
