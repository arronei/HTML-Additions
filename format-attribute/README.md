# The `format` attribute

**Stage 0: Proposal.** [What the stages mean](../process/)

The `format` attribute on `<data>` and `<time>` elements shows the element's machine-readable value in a
human-readable format, in the language of the page and the reader's own regional conventions:

```html
<html lang="en">
<data value="1234.5" format="currency EUR">1234.50 EUR</data>
<time datetime="2026-12-14" format="date long">2026-12-14</time>
<time datetime="2026-12-14T09:00Z" format="relative">2026-12-14 09:00 UTC</time>
<!-- a reader who prefers en-GB sees: €1,234.50  14 December 2026  3 hours ago -->
<!-- a reader who prefers en-US sees: €1,234.50  December 14, 2026  3 hours ago -->
```

- `<data>` takes `number`, `percent`, `currency <code>`, `unit <unit>`, and `compact`, each with `signed`.
- `<time>` takes `date`, `time`, `datetime` (with a style and an optional time zone), `relative`, and `duration`.
- The precision comes from the value: `value="3.10"` shows two decimal places, and a time with seconds shows them.
- The words follow the element's `lang`. When `lang` has no region, the region comes from the reader's preferred
  languages, if one is the same language, so a British reader of an English page gets British dates.
- Global dates and times are shown in the reader's time zone, unless a zone is named: `format="datetime long
  Europe/London"`.
- The element's contents are fallback. The browser shows the formatted text in their place without changing the DOM,
  and `element.formattedValue` returns it.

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
