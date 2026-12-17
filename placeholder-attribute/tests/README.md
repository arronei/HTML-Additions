# Image placeholders: tests

Conformance tests for the [Image Placeholders spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

Images that should wait are lazily loaded and placed far below the viewport, so they never load until a test sets
`loading="eager"`. Each image is a new `data:` URL, so none is already in the cache.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/placeholder-attribute/tests/idl.html) | `placeholder` reflects its content attribute on `HTMLImageElement` and `HTMLVideoElement`, and isn't added to other elements. |
| [presentational-hint.html](https://github.com/arronei/HTML-Additions/blob/main/placeholder-attribute/tests/presentational-hint.html) | The attribute parses as a keyword, then a color, then a URL, and sets `image-placeholder`. Covers case, whitespace, `transparent`, relative and invalid URLs, words that aren't keywords, and `video`. |
| [loading-state.html](https://github.com/arronei/HTML-Additions/blob/main/placeholder-attribute/tests/loading-state.html) | `:loading` matches an `img` until its image loads, and a `video` until its poster loads, but not after an error or with nothing to load. `:failed` matches an `img` or `video` that could not load, including `src=""`, and stops when a new image loads. `:stalled` does not match images that are not stuck. Inputs, and `:placeholder-shown`, are unaffected. |
| [property.html](https://github.com/arronei/HTML-Additions/blob/main/placeholder-attribute/tests/property.html) | The `image-placeholder` property's values, initial value, and computed URLs; it isn't inherited, and author rules win over the attribute. |
| [pseudo-element.html](https://github.com/arronei/HTML-Additions/blob/main/placeholder-attribute/tests/pseudo-element.html) | `::image-placeholder` is a selector, has the user agent styles (`GrayText`, a 0.2s opacity transition, opacity 0 once loaded), and takes author styles. |
