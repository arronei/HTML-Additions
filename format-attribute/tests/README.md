# Format attribute: tests

Conformance tests for the [Format attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

Expected strings come from the browser's own `Intl` objects, called with the options the spec lists, so the tests
don't depend on a particular version of the locale data.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [dates.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/dates.html) | `date`, `time`, and `datetime` on each kind of `<time>` value: styles, fields a value doesn't have, seconds and fractions, values shown as written, global dates and times in the reader's zone or a named zone, and values that aren't formatted. Also a `<time>` element's own text as its value. |
| [durations.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/durations.html) | `duration` on both forms of duration string, its display options, and invalid durations. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/idl.html) | `displayFormat` reflects the `displayformat` content attribute, and `formattedValue` is read-only, on `HTMLDataElement` and `HTMLTimeElement` only. |
| [locale.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/locale.html) | The formatting locale: `lang` with a region, a region borrowed from the user's preferred languages, unknown and invalid languages, Unicode extension keywords, and inheritance. |
| [numbers.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/numbers.html) | `number`, `percent`, `currency`, `unit`, and `compact` on `<data>`: precision from the value, exact decimals, options, parsing the attribute, values that aren't formatted, and `convert` for the measurement system of the reader's first preferred language. |
| [relative.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/relative.html) | `relative` on global and local dates and times, dates, months, and years: hours up to 24 hours away, calendar days after that, unit thresholds, rounding toward zero, the reader's time zone, and display options. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/format-attribute/tests/rendering.html) | The formatted text is rendered in place of the children without changing the DOM, is what `innerText` returns, updates when its inputs change, and is bidi-isolated. |

Nothing here tests the reader's regional settings (a 24-hour clock or a date order set in the operating system),
because a test page can't set them. That needs a browser's own test hooks.

The polyfill fails one subtest, "The DOM is not changed", because script can only show the formatted text by putting
it in the DOM. Its [README](../polyfill/README.md) lists this limitation.
