# Range inputs with several thumbs, version 2

**Stage 0: Proposal.** [What the stages mean](../process/)

A second take on ranges, built on [Open UI's `<rangegroup>`](https://open-ui.org/components/enhanced-range-input.explainer/).
[Version 1](../range-multiple/) gives one input two thumbs with a `multiple` attribute. Here a `<rangegroup>` element draws
the range inputs inside it as thumbs on one track. The two are kept side by side to compare.

```html
<rangegroup min="0" max="200">
  <legend>Price</legend>
  <label>From <input type="range" name="price-min" min="0" max="200" value="20"></label>
  <label>To <input type="range" name="price-max" min="0" max="200" value="80"></label>
</rangegroup>
<!-- the form submits price-min=20&price-max=80, with or without support for rangegroup -->
```

- **Each thumb is an ordinary input**, with its own name, label, value, step, limits, and `disabled`. A group can have
  one thumb, two, or more, and an empty group shows an empty track.
- **It works without support.** Such a browser shows a labeled slider for each input, and the form
  submits the same data as long as each input repeats the group's `min` and `max`.
- **The group sets the track** with `min` and `max`. An input that leaves out its own takes the group's, and one with
  tighter limits stops short of the ends.
- **`collision` says what happens when thumbs meet.** With `stop`, the default, a thumb stops at its neighbor. With `push`
  it pushes its neighbor along. With `overlap` it passes over it. `stepbetween="10"` keeps thumbs at least 10 apart
  when they stop or push.
- **Values set by markup or script are left as they are**, so what the form submits doesn't depend on the order they were
  set in.
- **Script:** `group.inputs` is the inputs, and `group.values` reads and sets all the numbers. `input` and `change` fire
  at the input that moved and bubble through the group.
- **Styling:** `::slider-track`, `::slider-thumb(1)`, `::slider-thumb(*)`, and `::slider-segment(2)`, with states such as
  `::slider-thumb(*):focus-visible`.
- **Assistive technology** gets a group named by its `<legend>`, with a slider for each input whose minimum and maximum say
  how far it can really go.

## What comes from Open UI, and what is new

The element, its attributes other than `collision`, and the pseudo-element names are Open UI's. The spec answers questions Open UI's explainer
leaves open: what happens when thumbs meet, how to style one thumb's state, and which limits assistive technology hears. It
[lists them all](spec/#relationship). Dragging the part between two thumbs, tick mark styling, and labels placed under their
thumbs are [left for later](spec/#later).

## What Chromium already has

Chromium has an unfinished `RangeGroup` feature, on with `--enable-experimental-web-platform-features`. As of December 23,
2026, on Chromium's main branch:

| Part | In Chromium | Left for a patch |
| --- | --- | --- |
| The element and its interface | `HTMLRangeGroupElement` with `disabled`, `form`, `name`, `min`, `max`, `stepBetween`, `type`, and `willValidate` | `collision`, `inputs`, and `values` |
| [Form association](spec/#form-association) | The group is in `form.elements` and submits nothing; `legend.form` | Nothing found |
| [Disabling](spec/#disabled) | Passed down to controls, with the legend exception; a group is disabled when all its thumbs are | Nothing found |
| [Limits](spec/#thumb-range) | No | The group's `min`, `max`, and step base for each input, and [updating values](spec/#sanitizing) when an input joins or leaves |
| [Neighbors](spec/#neighbor-limits) | No | `stepbetween`, and `collision` with its three behaviors |
| [Rendering](spec/#rendering) | No: the inputs are drawn as separate sliders | One track, its thumbs, and its segments |
| [Keyboard and pointer](spec/#interaction) | Each input's own | The limits, and picking a thumb from a press on the track |
| [Pseudo-elements](spec/#pseudo-elements) | No | `::slider-track`, `::slider-thumb()`, `::slider-segment()`, `::slider-fill`, and the thumb states |
| [Accessibility](spec/#a11y) | A disabled group is updated in the accessibility tree | The group's role and name, and each slider's moving limits |

This was read from the source and not checked in a build. The element's code is in
[html_range_group_element.cc](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/html/forms/html_range_group_element.cc).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/), which checks a browser's own implementation. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), and notes on what it can't do. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and the [requirements](tests/REQUIREMENTS.md) they cover. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=range-multiple-v2), and the [patch file](patch/range-multiple-v2.patch). |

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
