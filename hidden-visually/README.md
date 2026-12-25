# Visually hidden content

**Stage 0: Proposal.** [What the stages mean](../process/)

Two new keywords of the `hidden` attribute hide content from sight but leave it in the accessibility tree, so screen
readers still read it:

```html
<a href="/report.pdf" target="_blank">
  Annual report <span hidden="visual">(opens in a new tab)</span>
</a>

<a href="#main" hidden="until-focus">Skip to content</a>
```

- They replace the `.sr-only` / `.visually-hidden` CSS class that sites copy today. The user agent style sheet does
  the same thing: the element takes up no space and is clipped to nothing, but it is still rendered.
- `until-focus` shows the element while it, or something inside it, has focus. That suits skip links.
  `visual` stays hidden, which suits a native checkbox whose label draws the box.
- `until-focus` also shows while it is the target of a fragment link, and while a popover it opened is
  showing, so a visually hidden menu button stays put while its menu is open.
- The `:revealed` pseudo-class matches a `until-focus` element while it is shown, for any of those three
  reasons, so one rule styles the shown state.
- The keywords were `visually` and `visually-until-focus` in earlier drafts. They are not keywords now, so a browser
  that implements this draft treats them as plain `hidden`. The Chromium patch in [patch/](patch/) still uses those
  names.
- `element.hidden` returns `"visual"` or `"until-focus"`, as it returns `"until-found"` today.
- Find-in-page skips visually hidden text, but selection and copy include it, in both the plain text and the HTML
  on the clipboard. The HTML keeps the `hidden="visual"` attribute.
- Browsers without support treat the new keywords as plain `hidden`, so the content is hidden from everyone until the
  polyfill loads.
- The user agent rule is the same CSS as the class, so author rules that set `position` or `width` can still undo it.
  The companion CSS proposal, [`visibility: visually-hidden`](https://github.com/arronei/CSS-Additions/tree/main/visibility-visually-hidden),
  does the job in one value that only `visibility` undoes, and the rule could switch to it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=hidden-visually), and the [patch file](patch/hidden-visually.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 30 automated checks read NOT SUPPORTED, 5 accessible-name checks CAN'T RUN HERE (they need the Experimental Web Platform features flag), the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 12 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Visually hidden content](https://github.com/arronei/HTML-Additions/tree/main/hidden-visually) by Arron Eicholz
