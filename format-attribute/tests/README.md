# Format attribute: tests

Conformance tests for the [Format attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and what
  is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. `node tools/run-tests.mjs --baseline format-attribute`, in a stock Chrome, fails if
  any other subtest passes.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a pass or fail for each behavior that script can see and a check by eye for the rest. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

Expected strings come from the browser's own `Intl` objects, called with the options the spec lists, so the tests
don't depend on a particular version of the locale data.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/accessibility.html) | The accessible name of a button or link has the formatted text in place of the element's contents, and follows changes. Uses testdriver.js to read the computed label. |
| [convert.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/convert.html) | `convert`: each row of the conversion table, for the reader's measurement system, exact conversion, significant digits, units that are not converted, and the display and `signed` options. |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/copy.https.html) | Copying a selection, or a word selected with the mouse, copies the formatted text. It reads the clipboard, which needs a secure context, hence `.https`. |
| [dates.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/dates.html) | `date`, `time`, and `datetime` on each kind of `<time>` value: styles, fields a value doesn't have, seconds and fractions, values shown as written, global dates and times in the reader's zone or a named zone, and values that aren't formatted. Also a `<time>` element's own text as its value. |
| [durations.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/durations.html) | `duration` on both forms of duration string, everything HTML's duration parsing rules accept, a duration of zero, its display options, and values that aren't durations. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/events.html) | A click on the formatted text goes to the element, and double-clicking a word of it selects that word, with real pointer input through testdriver.js. |
| [find-in-page.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/find-in-page.tentative.html) | Find matches the formatted text and not the fallback. Find-in-page has no API, so this uses the non-standard `window.find()` as a proxy, hence `.tentative`. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/idl.html) | `displayFormat` reflects the `displayformat` content attribute and runs custom element reactions, and `formattedValue` is read-only and computed when it is read, on `HTMLDataElement` and `HTMLTimeElement` only. |
| [locale-pragma.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/locale-pragma.html) | Without a `lang` attribute, the language is the one in `<meta http-equiv="content-language">`. |
| [locale.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/locale.html) | The formatting locale: `lang` with a region, a region borrowed from the user's preferred languages, unknown and invalid languages, Unicode extension keywords, inheritance, `xml:lang`, and shadow trees. |
| [numbers.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/numbers.html) | `number`, `percent`, `currency`, `unit`, and `compact` on `<data>`: precision from the value, exact decimals, options, parsing the attribute, values that aren't formatted, and `convert` for the measurement system of the reader's first preferred language. |
| [parsing.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/parsing.html) | The format token list: every keyword and option in any ASCII case, ASCII whitespace, the first option of a kind, and options that are unknown or belong to another keyword. |
| [relative-update.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/relative-update.html) | A rendered relative time updates by itself within a minute, without moving focus. It can take 65 seconds. |
| [relative.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/relative.html) | `relative` on global and local dates and times, dates, months, and years: hours up to 24 hours away, calendar days after that, unit thresholds, rounding toward zero, the reader's time zone, and display options. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/rendering.html) | The formatted text is rendered in place of the children without changing the DOM, can be selected, takes the element's styles, is what `innerText` returns, updates when its inputs change, works in shadow trees, and is bidi-isolated by a user agent style sheet rule. |
| [reftests/formatted-text.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/reftests/formatted-text.html) | The formatted text is painted, in the element's styles, in place of the contents. |

## Other readers

Some of what the spec says shows only to certain readers. With one preferred language and a UTC clock, a browser that
never borrows a region, or shows a date in the wrong time zone, can pass. So also run the tests with other languages
and time zones, for example:

```sh
TZ=America/Los_Angeles CHROME_ARGS=--accept-lang=en-GB,en,pt-BR,zh-TW node tools/run-tests.mjs format-attribute
TZ=Asia/Kolkata CHROME_ARGS=--accept-lang=de-DE,de node tools/run-tests.mjs format-attribute
```

The first covers the UK measurement system and the second the metric one. Run them with the operating system's own
regional settings at their defaults: a browser that honours a custom setting, as the spec says it must, shows text that
differs from what `Intl` gives, and these tests expect what `Intl` gives.

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its element is
formatted. Where it isn't, as in a browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/reader-settings-manual.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/manual/reader-settings-manual.html) | The reader's regional settings (clock, date order, separators, measurement system) are honoured, an author's keyword in `lang` wins over them, and the rendering updates when settings, preferred languages, or the time zone change. |
| [manual/user-features-manual.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/manual/user-features-manual.html) | Find-in-page, selecting and copying, the tooltip and accessible description of a relative time, the accessibility tree, and what a screen reader says. |

## With the polyfill

`node tools/run-tests.mjs --polyfill format-attribute` runs these tests against the polyfill. 17 of the 186 subtests are
expected to fail ([expected-failures.json](../polyfill/expected-failures.json)). [REQUIREMENTS.md](REQUIREMENTS.md)
labels each one:

- **Limit of script**, 2: real, selectable text with an unchanged DOM, and `revert` going back to the user agent's bidi
  isolation.
- **Polyfill gap**, 13: a script could do these, and this one doesn't. The DOM changes (2), `innerText` (2), the text of
  a formatted `<time>` element's own Text node, the isolation rule's place in the cascade, shadow trees, the language
  from `xml:lang`, a shadow host, or a `<meta>` element (4), exact unit conversion, and TypeErrors from the getters.
- **Polyfill bug**, 2: years written with fewer than four digits, and durations that aren't valid duration strings but
  that HTML's rules accept.
