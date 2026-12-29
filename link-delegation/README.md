# Link delegation

**Stage 0: Proposal.** [What the stages mean](../process/)

`activates` on any element holds the ID of a link or a button, and a click anywhere in the element goes to it. It is for
cards and table rows that should act as one big link or button and still have other controls in them.

```html
<article class="card" activates="post-123">
  <img src="lighthouse.jpg" alt="">
  <h3><a id="post-123" href="/posts/123">A week in a lighthouse</a></h3>
  <p>No visitors, no signal, and a lamp that must not go out.</p>
  <button type="button">Save</button>
</article>
```

- **Controls keep their clicks.** Links, buttons, fields, and anything with `tabindex` in the area work as they always do.
- **It is a real click on the target.** On a link, Ctrl, ⌘, and the middle button open a new tab, `target` and `download` apply, and routers
  that listen for clicks on links keep working.
- **The target can be a button**, such as one that opens a dialog. A second click on the area closes a popover that the first one opened.
- **Text can be selected.** Dragging to select doesn't count as a click, and neither does a press in the area that is released on a button in it.
- **The target can be anywhere in the same tree**, inside the area or not, and several areas can share it.
- **The innermost area wins.** An area with an empty `activates=""` does nothing, which leaves a part of a card out.
- **Nothing can loop.** A click is delegated at most once, and always to a link or a button. An area is never a
  target, and a target is never an area, so circular references are harmless.
- **Nothing changes for the keyboard or for assistive technology.** The link or button is what they use.
- `:delegates` matches an area that has a link or button to go to. Only those get the hand by default, and a page can style just them.
- `:delegate-hover` and `:delegate-active` match the target while the pointer is over, or presses, one of its areas.
- In script, `area.activatesElement = link` connects an element that has no ID.

It builds on Open UI's [Link Area Delegation explainer](https://open-ui.org/components/link-area-delegation.explainer/), which marks
the area and a link inside it with an attribute each. The spec
[compares the two](https://arronei.github.io/HTML-Additions/link-delegation/spec/#relation-to-open-ui).

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working polyfill, the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in web-platform-tests format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=link-delegation), and the [patch file](patch/link-delegation.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 22 automated checks read NOT SUPPORTED, the check of behavior the feature mustn't change reads UNCHANGED, and the 10 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Link delegation](https://github.com/arronei/HTML-Additions/tree/main/link-delegation) by Arron Eicholz
