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
- CSS styles the facade: `object-fit` and `object-position` place the poster, the caption takes the iframe's
  `font` and `color`, `:waiting-for-interaction` matches while the iframe waits, and `::poster-button` is the
  play button.
- Browsers without support treat the unknown keyword as `eager` and load the frame, as they do today.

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
