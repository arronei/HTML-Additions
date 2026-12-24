# The `highlight` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `highlight` attribute on a `<code>` element names the code's language, and the browser highlights its syntax:

```html
<pre><code highlight="js">const answer = add(40, 2); // the sum</code></pre>
```

```css
code::token(keyword) { color: purple; }
code::token(comment) { color: gray; }
```

- The browser splits the text into tokens, such as keywords, strings, and comments, and colors them with a default
  theme that follows `color-scheme`. Pages no longer need highlight.js or Prism for common languages.
- Every browser supports `html`, `css`, `javascript` (or `js`), `json`, and `typescript` (or `ts`). Other languages
  use the names in the [language registry](languages.md). An unknown language shows as plain text.
- `::token(name)` restyles one kind of token, and `::token(name, js)` only that kind in one language, including
  JavaScript inside a `<script>` in highlighted HTML. The 13 names are `comment`, `keyword`, `string`, `number`,
  `literal`, `function`, `type`, `property`, `operator`, `punctuation`, `tag`, `attribute`, and `selector`.
- Tokens are painted like the CSS Custom Highlight API's highlights. The DOM, the text, and the accessibility tree
  don't change, and editable code is highlighted again as the user types.
- Copying highlighted code keeps the colors in the rich-text copy, as inline styles, so code pasted into an email or a
  document looks the same. The plain-text copy is unchanged.
- Languages added from script and highlighting in `<textarea>` are in the spec's For later section. Line numbers and
  marked lines are becoming a proposal of their own.
- `code.highlight` reflects the attribute, and `CSS.highlightLanguages` lists the languages the browser supports.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [languages.md](languages.md) | The registry of language names and aliases that browsers accept. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which lists every requirement and the tests that check it. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=highlight-attribute), and the [patch file](patch/highlight-attribute.patch). |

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
