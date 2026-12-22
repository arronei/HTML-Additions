# Line numbers and marked lines

**Stage 0: Proposal.** [What the stages mean](../process/)

**First draft.** The spec is written. The polyfill, demos, and tests come once the names and the shape are settled.

Three attributes on `<pre>` ask the browser to number the lines of preformatted text and to mark some of them:

```html
<pre linenumbers linestart="118" marklines="119-120">
  if (!user) return null;
  const name = user.name;
  return name;
</pre>
```

- `linenumbers` draws each line's number in a gutter beside the text. `linestart` gives the first number.
- `marklines` takes line numbers and ranges, such as `2 4-6`, and tints those lines.
- The numbers and marks are drawn by the browser. They aren't text: they aren't selected, copied, or found, the
  document is unchanged, and a long line that wraps keeps one number.
- `pre::line-number` styles the numbers, and `pre::marked-line` styles the marks.
- It works on any `<pre>`: code, logs, diffs, poems. It doesn't need the
  [Highlight attribute](../highlight-attribute/), from which it was split, and works with it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |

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
