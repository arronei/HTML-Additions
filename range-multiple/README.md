# Range inputs with two thumbs

**Stage 0: Proposal.** [What the stages mean](../process/)

The `multiple` attribute on a range input gives it two thumbs, a low one and a high one, for picking a range such
as a price filter:

```html
<input type="range" name="price" min="0" max="200" step="5" value="20,80" multiple>
<!-- the form submits price=20%2C80 -->
```

- `value` is the two numbers with a comma, `"20,80"`, and the form submits it as one entry, as
  `<input type=email multiple>` does.
- `values` reads and sets them as numbers: `input.values` is `[20, 80]`, and `input.values = [40, 120]` moves both
  thumbs.
- `stepUp(1, "high")` and `stepDown(1, "low")` move one thumb by steps from script.
- For later: words for each thumb's value, such as "Tuesday", from the labels of a `<datalist>`, as the rating
  input names its ratings.
- The thumbs never cross, but can meet, so `50,50` is a valid value. A minimum and a maximum gap (`mingap`,
  `maxgap`) are a for-later idea: the spec keeps the `mingap` design under Alternate proposals. A value such as `80,20` is sorted, a missing number means the end of the
  range, and each number is clamped to `min`, `max`, and `step`.
- Each thumb is its own tab stop and slider, named "low" and "high" after the label, and moves with the keys
  a single range uses.
- `::slider-thumb(low)` and `::slider-thumb(high)` style one thumb, and `::slider-fill` is the track between them.
  `::slider-thumb(high):focus-visible`, `:hover`, and `:active` match only the thumb in that state.
- Browsers without support show one thumb in the middle. They submit one number, so the spec advises servers to
  accept one and shows how a page can tell the server which it sent.
- Three or more thumbs are left for later; the spec's [For later](spec/#later) section says what that would take.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=range-multiple), and the [patch file](patch/range-multiple.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 21 automated checks read NOT SUPPORTED, the 1 check of behavior the feature mustn't change reads UNCHANGED, and the 14 checks by eye are disabled. |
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
