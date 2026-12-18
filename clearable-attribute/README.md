# The `clearable` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

`clearable` on an `<input>` asks the browser for a clear button: a small cross at the end of the control that empties
it.

```html
<label>City <input type="text" name="city" clearable></label>
<label>Arrive <input type="date" name="arrive" clearable></label>
<label>Photo <input type="file" name="photo" accept="image/*" clearable></label>
```

- Browsers show such a button on some controls today, each in its own way: on a search field in some browsers, on a
  date field in some, never on a text, number, or file control. Authors can't ask for one or count on one.
- It applies to text, search, tel, url, email, password, number, date, month, week, time, datetime-local, and file
  inputs. On `type="rating"` the [rating input](../rating-input/) proposal says what it does.
- The button shows only while there is something to clear, and never on a read-only or disabled control. A required
  control keeps it.
- Clicking it empties the control, fires `input` and then `change`, and leaves the focus in the control.
- It is not a tab stop. The keys that edit a control already clear it. A file control has no such keys, so Delete and
  Backspace clear a focused file control that has the attribute.
- The button has a slot inside the control's box that is always there, so text doesn't move when the cross comes and
  goes. `::clear-icon`, from CSS Form Control Styling, styles it, and `::clear-icon { display: none }` hides it.
- It is a boolean attribute, the same one the rating control has. Without it, nothing changes.

Prior art: the CSS Working Group is standardizing `::clear-icon` for the search field's button
([csswg-drafts#5365](https://github.com/w3c/csswg-drafts/issues/5365),
[#11892](https://github.com/w3c/csswg-drafts/issues/11892)). That styles a button where a browser has one. This
proposal is the HTML side: a way to ask for the button.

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
