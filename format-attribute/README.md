# The `displayformat` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `displayformat` attribute on `<data>` and `<time>` elements shows the element's machine-readable value in a
human-readable format, in the language of the page and the reader's own regional conventions:

```html
<html lang="en">
<data value="1234.5" displayformat="currency EUR">1234.50 EUR</data>
<time datetime="2026-12-14" displayformat="date long">2026-12-14</time>
<time datetime="2026-12-14T09:00Z" displayformat="relative">2026-12-14 09:00 UTC</time>
<!-- a reader who prefers en-GB sees: €1,234.50  14 December 2026  3 hours ago -->
<!-- a reader who prefers en-US sees: €1,234.50  December 14, 2026  3 hours ago -->
```

- `<data>` takes `number`, `percent`, `currency <code>`, `unit <unit>`, and `compact`, each with `signed`.
- A unit is shown as written unless the author adds `convert`: `displayformat="unit kilometer convert"` shows miles
  to a reader in the United States.
- `<time>` takes `date`, `time`, `datetime` (with a style and an optional time zone), `relative`, and `duration`.
- The precision comes from the value: `value="3.10"` shows two decimal places, and a time with seconds shows them.
- The words follow the element's `lang`. When `lang` has no region, the region comes from the reader's preferred
  languages, if one is the same language, so a British reader of an English page gets British dates.
- Settings the reader made in their operating system, such as a 24-hour clock, are honoured. Pages can read them from
  the formatted text, and the spec's privacy section says so.
- Relative times count hours up to 24 hours away, then calendar days in the reader's time zone.
- Global dates and times are shown in the reader's time zone, unless a zone is named: `displayformat="datetime long
  Europe/London"`.
- The element's contents are fallback. The browser shows the formatted text in their place without changing the DOM,
  and `element.formattedValue` and `innerText` return it.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which lists every requirement and the tests that check it. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=format-attribute), and the [patch file](patch/format-attribute.patch). |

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
