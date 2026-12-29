# Image placeholders

**Stage 0: Proposal.** [What the stages mean](../process/)

The `placeholder` attribute on `<img>` and `<video>` elements says what to show in the element's box until its image
arrives: a color, a tiny preview image, or a built-in loading indicator.

```html
<img src="photo.jpg" width="800" height="600" alt="…" placeholder="#7a8b9c">
<img src="photo.jpg" width="800" height="600" alt="…" placeholder="data:image/webp;base64,UklGRm4AAAB…">
<img src="avatar.png" width="64" height="64" alt="…" placeholder="spinner">
```

- The value is a keyword (`spinner`, `shimmer`, or `none`), else a CSS color, else a URL. A `data:` URL of a few
  hundred bytes makes a good preview.
- The placeholder goes away when the image has loaded, with a short fade, or when loading fails, so the alt text shows
  as it does today. It never changes the element's size.
- A progressive image's placeholder leaves at its first rough pass. On a video that isn't fetching yet, such as one with
  `preload="none"`, `spinner` and `shimmer` wait until loading starts; a color or preview shows throughout.
- Kept for later, in the spec's "For later" section: `placeholder` on `<source>`, more elements, more keywords.
- The attribute maps to a CSS property, `image-placeholder`, which also works for background images and site-wide
  defaults. The `::image-placeholder` pseudo-element styles it, and `:loading` matches while the image is
  waiting. `:failed` matches an image that could not load, including `src=""`, and `:stalled` one that has stopped
  receiving data. `:image-placeholder-shown` matches until a progressive image's first rough pass, when the
  placeholder leaves:

```css
img { image-placeholder: shimmer; }
img::image-placeholder { color: steelblue; filter: blur(8px); transition: opacity 0.5s; }
```

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=image-placeholder-attribute), and the [patch file](patch/placeholder-attribute.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 35 automated checks read NOT SUPPORTED, 1 reduced-motion check CAN'T RUN HERE (it needs the reduce-motion setting), the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 11 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

The CSS parts, the property and the pseudo-element, belong in CSS Images and CSS Pseudo-Elements. They are specified
here so the proposal is complete. Compare [CSS Additions](https://github.com/arronei/CSS-Additions).

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Image placeholders](https://github.com/arronei/HTML-Additions/tree/main/image-placeholder-attribute) by Arron Eicholz
