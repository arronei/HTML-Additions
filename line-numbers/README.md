# Line numbers and marked lines

**Stage 0: Proposal.** [What the stages mean](../process/)

Three attributes on `<pre>` and `<code>` ask the browser to number the lines of preformatted text and to mark some of
them, and a link can point at a line:

```html
<pre id="user" linenumbers linestart="118" marklines="119; added: 120">
  if (!user) return null;
  const name = user.name;
  return name.trim();
</pre>

<a href="#user:L120">line 120</a>
```

- `linenumbers` draws each line's number in a gutter beside the text. `linestart` gives the first number.
- `marklines` takes line numbers and ranges, such as `2 4-6`, and tints those lines. A mark can have a kind, as in
  `added: 4-6; removed: 2`. `added` and `removed` have a default style, and authors can name their own.
- A URL fragment such as `#user:L120` or `#user:L118-L120` scrolls to those lines and marks them with the kind
  `target`.
- The numbers and marks are drawn by the browser. They aren't text: they aren't selected, copied, or found, the
  document is unchanged, and a long line that wraps keeps one number.
- `::line-number` styles the numbers, `::marked-line` every mark, and `::marked-line(added)` the marks of one kind.
- It works on any `<pre>` or `<code>`: code, logs, diffs, poems. It doesn't need the
  [Highlight attribute](../highlight-attribute/), from which it was split, and works with it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A JavaScript implementation, with a [polyfill demo](polyfill/demo.html) and its own tests. |
| [tests/](tests/) | Conformance tests in web-platform-tests format, with reftests for what is drawn, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=line-numbers), and the [patch file](patch/line-numbers.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 14 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 19 checks by eye are disabled. |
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
