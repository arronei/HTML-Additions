# Click-to-load iframes

**Stage 0: Proposal.** [What the stages mean](../process/)

`loading="interaction"` on an `<iframe>` loads nothing, and sends no request to the embedded page's server, until
the user activates it. Until then the browser shows a facade: the `poster` image, the iframe's `title`, and a play
button.

```html
<iframe src="https://video.example/embed/123" title="Launch day keynote"
        poster="thumb.jpg" loading="interaction"></iframe>
<!-- shows thumb.jpg, "Launch day keynote", and a play button; nothing is fetched from video.example -->
```

- One click, or Enter or Space on the focused iframe, loads the frame. The click's user activation carries into
  the frame for the features its `allow` attribute names, so with `allow="autoplay"` a video can start playing with
  sound without a second click. The frame can't use the click for anything else, such as opening a popup.
- The iframe is one tab stop, exposed as a button named by its `title`.
- Canceling the `click` event keeps the iframe waiting, so a page can ask for consent first.
- `iframe.loading = "eager"` loads it from script. `iframe.poster` reflects the attribute as a URL.
- The user's click covers one origin. If script later points the frame at another origin, it waits again; the same
  origin loads at once.
- A link, a form, or `window.open()` that targets a waiting frame by name loads there and ends the wait.
- `<embed>` and `<object>` take the same `loading="interaction"` and `poster`, and show the same facade.
- A browser may show the host a frame will load from, may always load frames from sites the user trusts, and may
  make other third-party frames wait in a data saver mode.
- A page that uses the click as a consent gate needs a support check first, because a browser without support
  loads the frame at once. The spec has the code.
- CSS styles the facade: `object-fit` and `object-position` place the poster, the caption takes the iframe's
  `font` and `color`, `:waiting-for-interaction` matches while the iframe waits, and `::poster-button` is the
  play button.
- Browsers without support treat the unknown keyword as `eager` and load the frame, as they do today.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=iframe-poster), and the [patch file](patch/iframe-poster.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 18 automated checks read NOT SUPPORTED, 6 read CAN'T RUN HERE (5 need your click on an example, and the accessible-name check needs the Experimental Web Platform features flag), the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 15 checks by eye are disabled. |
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
