# The `clearable` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

`clearable` on an `<input>`, `<textarea>`, or `<select>` asks the browser for a clear button: a small cross at the
end of the control that empties it.

```html
<label>City <input type="text" name="city" clearable></label>
<label>Arrive <input type="date" name="arrive" clearable></label>
<label>Photo <input type="file" name="photo" accept="image/*" clearable></label>
<label>Comment <textarea name="comment" clearable></textarea></label>
<label>Country
  <select name="country" clearable>
    <option value="">Any country</option>
    <option>Portugal</option>
  </select>
</label>
```

- Browsers show such a button on some controls today, each in its own way: on a search field in some browsers, on a
  date field in some, never on a text, number, or file control. Authors can't ask for one or count on one.
- It applies to text, search, tel, url, email, password, number, date, month, week, time, datetime-local, and file
  inputs. On `type="rating"` the [rating input](../rating-input/) proposal says what it does.
- It applies to every `<textarea>`, where the cross is in the top end corner. A drop-down `<select>` goes back to
  its first option with an empty value, and has no button without one; its cross is between the selected option and
  the arrow. A list box is cleared by deselecting
  everything.
- A file control with `multiple` lists its files, each with its own cross, so the user can take one wrong file out.
  Picking files again adds to the list, without duplicates. From the keyboard, the arrow keys reach a file and
  Delete removes it. `beforeinput` carries the files about to go
  in its `dataTransfer`. `::file-list` and `::file-item` style the list and its rows.
- The button shows only while there is something to clear, and never on a read-only or disabled control. A required
  control keeps it.
- Clicking it empties the control, fires `input` and then `change`, and leaves the focus in the control. Before
  that it fires a cancelable `beforeinput` with the input type `deleteContent`, so a page can stop the clear.
  Canceling the click or the key press stops it too.
- It is not a tab stop. The keys that edit a control already clear it. A file control and a select have no such keys, so
  Delete and Backspace clear a focused one that has the attribute.
- The button has a slot inside the control's box that is always there, so text doesn't move when the cross comes and
  goes. `::clear-icon`, from CSS Form Control Styling, styles it and its width sets the slot's. For touch, the browser
  makes the tap area at least its platform's minimum target size. `::clear-icon { display: none }` hides the button.
- `:clearable` matches a control that has something to clear, with or without focus, so a page can mark the filters that are set.
- It is a boolean attribute, the same one the rating control has. Without it, nothing changes.

Prior art: the CSS Working Group is standardizing `::clear-icon` for the search field's button
([csswg-drafts#5365](https://github.com/w3c/csswg-drafts/issues/5365),
[#11892](https://github.com/w3c/csswg-drafts/issues/11892)). That styles a button where a browser has one. This
proposal is the HTML side: a way to ask for the button.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=clearable-attribute), and the [patch file](patch/clearable-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 13 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 15 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the spec's examples working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `clearable` attribute](https://github.com/arronei/HTML-Additions/tree/main/clearable-attribute) by Arron Eicholz
