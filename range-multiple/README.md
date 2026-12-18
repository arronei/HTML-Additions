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
