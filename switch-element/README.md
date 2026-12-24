# Switch element

**Stage 0: Proposal.** [What the stages mean](../process/)

A `<switch>` element for a setting that is either on or off and takes effect at once, such as Wi-Fi:

```html
<label><switch name="wifi" checked></switch> Wi-Fi</label>

<label>
  <switch name="location">
    <on>On</on>
    <off>Off</off>
    <thumb><on>✓</on><off>✗</off></thumb>
  </switch>
  Location
</label>
```

![Switches that are off and on: plain, with words, with a mark in the thumb, focused, and disabled](spec/images/states.png)

- The user clicks it, presses Space, or drags the thumb. `click`, `input`, and `change` fire as on a checkbox, and
  canceling the `click` refuses the change.
- `checked` is the starting state, `switch.checked` and `:checked` are the current one, and a form gets `wifi=on` or
  nothing, all as with a checkbox. There is no third state.
- `<on>`, `<off>`, and `<thumb>` are optional and hold real content, so words can be translated and icons can use the
  text color. The label names the switch, and screen readers say "on" or "off" themselves.
- Every part is a CSS box. The track is still by default and a few lines of CSS make it slide.
  `switch-position` is the thumb's place from 0 to 1, also while it is dragged, and everything else follows it.
- The switch keeps its size when it changes, whatever the lengths of its two sides, and on is at the end of the line in
  every writing direction.

## Where it comes from

This is [Open UI's switch element explainer](https://open-ui.org/components/switch.explainer/) written out as a spec, with
all its anatomy pictures and edge cases. Open UI now supports
[`<input type="checkbox" switch>`](https://html.spec.whatwg.org/multipage/input.html#attr-input-switch) instead, which is now in the HTML
Standard and which Safari has shipped since 17.4.
That one works as a checkbox in older browsers but can't have content. The spec says how the two
[relate](spec/index.html#upstream).

For a button that stays pressed, such as Bold or Mute, see [Toggle buttons](../toggle-button/).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A JavaScript implementation, with the [polyfill demo](polyfill/demo.html) and its own tests. |
| [tests/](tests/) | Conformance tests in web-platform-tests format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=switch-element), and the [patch file](patch/switch-element.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 24 automated checks read NOT SUPPORTED, the 2 checks of behavior the feature mustn't change read UNCHANGED, and the 16 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | Try the feature in any browser. It runs the polyfill, so it doesn't say whether the browser implements the spec. |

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
