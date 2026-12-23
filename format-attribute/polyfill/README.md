# `displayformat` attribute polyfill

A working JavaScript implementation of [The Format Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [format-attribute.js](format-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `displayformat` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live, with a picker that changes the `lang` they're formatted in. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="format-attribute.js"></script>

<html lang="en">
<data value="1234.5" displayformat="currency EUR">1234.50 EUR</data>
<time datetime="2026-12-14T09:00Z" displayformat="relative">2026-12-14 09:00 UTC</time>
<!-- a reader who prefers en-GB sees: €1,234.50 3 hours ago -->
```

The script watches the document, so elements added later, and changes to `displayformat`, `value`, `datetime`, and `lang`,
work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom format-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 14 tests pass in Chrome. The conformance tests in [../tests/](../tests/) also run against the polyfill with
`node tools/run-tests.mjs --polyfill format-attribute`.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `parseFormatAttribute`, `classifyFormatOption` |
| 2.2 The formatted value | `computeFormattedValue` |
| 2.3 Numbers | `formatNumber` |
| 2.4 Converting units | `convertUnit`, `readersMeasurementSystem`, the `CONVERSIONS` table |
| 2.5 Dates and times | `parseDatetimeValue`, `parseDuration`, `formatDateFields` |
| 2.6 Relative times | `formatRelativeTime` |
| 2.7 Durations | `formatDuration` |
| 2.8 The IDL attributes | `displayFormat` and `formattedValue` on `HTMLDataElement` and `HTMLTimeElement` |
| 3.1 The formatting locale | `formattingLocale` |
| 4 Rendering | `updateRendering`, the `MutationObserver`, and the style sheet |

## Where the polyfill differs from the spec

1. **The DOM changes.** Script can't show text in place of an element's children, so the polyfill moves the children
   out, puts a text node with the formatted value in, and puts the children back when the element is no longer
   formatted. `textContent` and `innerHTML` return the formatted text while the element is formatted, and mutation
   observers see the swap. A clone of the element has the formatted text too.
2. **Updates are asynchronous.** The polyfill updates after a `MutationObserver` callback, so the rendering changes
   a microtask after the attribute does, and `innerText` read right after a change is the old text. `formattedValue` is
   always current. A change to the author's own Text node, while the element is formatted, isn't seen.
3. **Relative times** update every 30 seconds, and the tooltip is a `title` attribute that the polyfill sets, unless
   the author set one.
4. **The element's language** comes from the nearest `lang` attribute only. `xml:lang`, `<meta http-equiv=
   "content-language">`, the `Content-Language` header, and, in a shadow tree, the host's language are ignored.
5. **Time zone changes** are picked up on the next 30-second tick, not at once.
6. **Durations** need `Intl.DurationFormat`. Without it, a duration shows its fallback.
7. **The reader's regional settings** are out of reach. Script can't read a 24-hour clock, a date order, a separator,
   or a measurement system that the reader set in the operating system, so the polyfill formats with the locale's
   defaults, and `convert` goes by the region of the first preferred language. This is the part of the spec a
   browser has to do itself.
8. **Converted units** are computed as doubles, not exact decimals.
9. **`innerText`** returns the formatted text only because the polyfill puts that text in the DOM (item 1), so it does
   for an element that isn't being rendered too.
10. **The bidi isolation** is an author rule, because script can't add to the user agent's style sheet. An author rule
    with a lower specificity doesn't override it, and `revert` removes it.
11. **Shadow trees** are neither observed nor styled. Elements in them have a `formattedValue`, but show their contents.
12. **Two parsing bugs.** A year with fewer than four digits (`800`) isn't formatted, and neither is a duration that
    HTML's parsing rules accept but that isn't a valid duration string (`1h 2h`, `P1W`).
13. **The getters** don't throw a TypeError when they are called on another kind of object.

Of the subtests these fail, only two are out of reach for any script. [REQUIREMENTS.md](../tests/REQUIREMENTS.md)
labels each one as a limit of script, a gap, or a bug.

## Notes for browser engines

- **Formatting** is a thin layer over the engine's ICU-backed `Intl` objects: each keyword maps to one `Intl`
  constructor and an options bag, as the spec's algorithms list. Pass the `<data>` value to the number formatter as a
  decimal string, not a double, so precision is kept.
- **Rendering** is like `<input>`'s value: a user-agent shadow tree with one text node, which the author can't reach.
  Find-in-page, selection, copy, and the accessibility tree should treat it as ordinary text.
- **Relative times** need a timer only while the element is being rendered; one shared timer per document, aligned to
  the minute, is enough.
