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
