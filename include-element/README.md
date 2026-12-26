# The `include` element

**Stage 0: Proposal.** [What the stages mean](../process/)

The `<include>` element fetches a fragment of HTML from another URL and puts it in the page, so static sites can share
headers, footers, and navigation without a build step or script:

```html
<include src="/partials/header.html">
  <a href="/">Home</a>   <!-- shows until the header arrives, and if it fails -->
</include>
```

- The fetch doesn't block the parser. `blocking="render"` holds the first paint until the fragment is in, and
  `loading="lazy"` waits until the fallback is near the viewport.
- The element stays in the page with `display: contents`, and the fragment replaces its children. `load` and `error`
  fire at it, and changing `src` loads a new fragment.
- `src="/index.html#main-nav"` includes only the element with that ID.
- The fragment is sanitized as `setHTML()` sanitizes it: no scripts, event handlers, or `javascript:` URLs; styles stay.
  The `unsafe` attribute inserts it as written and runs its scripts. Content Security Policy treats those scripts as written in the page, so `'strict-dynamic'` doesn't vouch for them.
- Requests use CORS, relative URLs in the fragment resolve against the page, and nested includes stop at a repeated
  URL. A browser may also stop at a depth of its own choosing; the spec gives no number.
- Style sheets in a sanitized fragment from another origin apply only inside the include, as if wrapped in `@scope`.
- Includes inside a fragment from another origin load without the user's cookies, so it can't bring in their signed-in pages.
- Fragments are `text/html` and always UTF-8. A browser may insert a fragment as it arrives, or all at once.
- `include` is an ordinary element to the parser, so it can't be used in `<head>` or directly inside a `<table>`.
- `DOMContentLoaded` doesn't wait for includes, and `setHTML()` removes `<include>` by default.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=include-element), and the [patch file](patch/include-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 19 automated checks read NOT SUPPORTED, 2 read UNCHANGED (the parser's handling of the tag and `setHTML()` removing it by default, which the spec doesn't change), and the 7 checks by eye are disabled. |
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

> Based on [The `include` element](https://github.com/arronei/HTML-Additions/tree/main/include-element) by Arron Eicholz
