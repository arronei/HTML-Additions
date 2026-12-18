# Image placeholders polyfill

A working JavaScript implementation of the `placeholder` attribute in [Image Placeholders](../spec/index.bs). It
exists to show that the spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [placeholder-attribute.js](placeholder-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `placeholder` on images natively. |
| [demo.html](demo.html) | The spec's examples, running live, with every image held back for a few seconds so the placeholders show. |
| [slow.js](slow.js) | The demo's service worker, which delays responses for URLs with `?delay=<ms>`. Not part of the polyfill. |
| [photo.svg](photo.svg) | The demo's photo. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="placeholder-attribute.js"></script>

<img src="photo.jpg" width="800" height="600" alt="…" placeholder="spinner">
```

Load it in the `<head>`, before the images, so it can paint their placeholders before they start loading. It watches
the document, so images added later work without any setup.

The polyfill can't read the `image-placeholder` property or style the `::image-placeholder` pseudo-element, so it reads
two custom properties instead:

| Spec | Polyfill stand-in |
| --- | --- |
| `img { image-placeholder: shimmer; }` | `img { --image-placeholder: shimmer; }` |
| `img::image-placeholder { color: steelblue; }` | `img { --image-placeholder-color: steelblue; }` |
| `img:loading` | `img.placeholder-polyfill`, which matches only while a placeholder is shown |

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom placeholder-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 12 tests pass in Chrome. Without the script tag, 10 fail. The tests for a broken image and for other elements pass
either way, because a browser without support shows no placeholder there either.

The conformance tests in [../tests/](../tests/) pass with the polyfill except `property.html` and `pseudo-element.html`,
which need the CSS property and pseudo-element (item 1 below).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `parsePlaceholderValue`, `placeholderOf` |
| 2.2 The IDL attribute | `placeholder` getter and setter |
| 3.1 Waiting for an image | `isWaitingForImage`, `posterState` |
| 3.2 Painting the placeholder | `background`, `spinner`, `shimmer`, `updatePlaceholder` |
| 4.2 The `:loading`, `:failed`, and `:stalled` pseudo-classes | `isWaitingForImage`, `hasFailed`, and the `matches()` stand-in |

## Where the polyfill differs from the spec

1. **No CSS property or pseudo-element.** `image-placeholder`, `::image-placeholder`, `:loading`, `:failed`, and `:stalled` in a
   style sheet can't be polyfilled. Use the stand-ins above. `getComputedStyle(img).getPropertyValue('image-placeholder')`
   and `img.matches(':loading')` and `img.matches(':failed')` are patched for `img` and `video`, so scripts and the
   conformance tests can read the state, but `querySelector(':loading')` doesn't see it. Script can't tell that an
   image has stopped receiving data, so `matches(':stalled')` is always false.
2. **The placeholder is the element's background**, set with `!important` while it shows. It paints below the image,
   not above it, so there is no fade: the image covers it at once. An author background on the element is hidden while
   the placeholder shows, and comes back after.
3. **Background images** get no placeholder.
4. **Spinner size** is worked out when the placeholder appears, so it doesn't follow later changes to the box.
5. **Progressive images**: script can't see when an image has its first pass. The polyfill removes the placeholder
   once the browser knows a loading image's size, for every format, which is earlier than the spec's first pass for
   images that aren't progressive. `:loading` stops matching then too, though the spec keeps it until the load ends.
6. **URLs** in the attribute are parsed as UTF-8, whatever the document's encoding.

## Notes for browser engines

- **Waiting.** The state is already tracked: an `img`'s current request state, and a `video`'s poster, error,
  `networkState`, and `readyState`. `:loading`, `:failed`, and `:stalled` need invalidation when they change, and `:stalled` needs a timer per
  image request, as media elements have.
- **Painting.** `::image-placeholder` is like `::backdrop` with a fixed box: the content box of a replaced element.
  Spinner and shimmer can be drawn the way native progress indicators are, and should stop under reduced motion.
- **Fetching.** A URL placeholder is a CSS image, fetched when the element is rendered. Most placeholders are `data:`
  URLs, which decode without a fetch, so they can paint on the first frame.
