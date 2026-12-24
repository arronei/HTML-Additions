# Link delegation

**Stage 0: Proposal.** [What the stages mean](../process/)

`linkareafor` on any element holds the ID of a link, and a click anywhere in the element follows that link. It is for cards
and table rows that should act as one big link and still have buttons in them.

```html
<article class="card" linkareafor="post-123">
  <img src="lighthouse.jpg" alt="">
  <h3><a id="post-123" href="/posts/123">A week in a lighthouse</a></h3>
  <p>No visitors, no signal, and a lamp that must not go out.</p>
  <button type="button">Save</button>
</article>
```

- **Controls keep their clicks.** Links, buttons, fields, and anything with `tabindex` in the area work as they always do.
- **It is a real click on the link.** Ctrl, ⌘, and the middle button open a new tab, `target` and `download` apply, and routers
  that listen for clicks on links keep working.
- **Text can be selected.** Dragging to select doesn't follow the link.
- **The link can be anywhere in the same tree**, inside the area or not, and several areas can share it.
- **The innermost area wins.** An area with an empty `linkareafor=""` does nothing, which leaves a part of a card out.
- **Nothing can loop.** A click is delegated at most once, and always to a link. An area is never a target, and a link is never
  an area, so circular references are harmless.
- **Nothing changes for the keyboard or for assistive technology.** The link is what they use.
- `:link-delegate-hover` and `:link-delegate-active` match the link while the pointer is over, or presses, one of its areas.
- In script, `area.linkAreaForElement = link` connects a link that has no ID.

It builds on Open UI's [Link Area Delegation explainer](https://open-ui.org/components/link-area-delegation.explainer/), which marks
the area and a link inside it with an attribute each. The spec
[compares the two](https://arronei.github.io/HTML-Additions/link-delegation/spec/#relation-to-open-ui).

## Files

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. Build it with `bikeshed spec spec/index.bs spec/index.html`. |
| [polyfill/](polyfill/) | A working polyfill, the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests for browsers. |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
