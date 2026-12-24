# The `autocurrent` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `autocurrent` attribute marks the links to the current page, so sites stop marking them by hand. Put it on any
element, and the browser treats the links inside it that point at the page as if they had `aria-current="page"`.
Screen readers say "current page", and `:current-page` styles the link. Nothing is written into the markup:

```html
<nav autocurrent>
  <a href="/">Home</a>
  <a href="/docs/">Docs</a>
  <a href="/blog/">Blog</a>  <!-- on /blog/, this link is exposed as current and matches :current-page -->
</nav>
```

- One trailing slash and the page's fragment are ignored, so a link to `/blog` is current on `/blog/` and on
  `/blog/#comments`. The query is ignored too, so it is also current on `/blog/?utm_source=mail`.
- Links with their own fragment, such as a table of contents, are never marked.
- `autocurrent="section"` also marks links to the sections the page is in, as if they had `aria-current="true"`: on
  `/docs/forms/validation`, links to `/docs/` and `/docs/forms/`. They match `:current-section`.
- The links update when the URL changes without loading a page, such as with `history.pushState()` or the
  Navigation API, so single-page apps need no extra code.
- An `aria-current` the author sets wins. `aria-current="false"` keeps a link unmarked.
- Style the current link with `a:current-page`.
- Writing a real `aria-current` attribute instead, or as well, is described in the spec's alternate proposals and
  is still under consideration. The polyfill has to write the attribute, because script has no other way to tell
  assistive technology.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=autocurrent-attribute), and the [patch file](patch/autocurrent-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 13 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 3 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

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
