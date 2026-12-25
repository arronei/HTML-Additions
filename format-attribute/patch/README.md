# Try The `displayformat` attribute in Chromium

This folder holds a Chromium patch that implements [The `displayformat` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`format-attribute.patch`](format-attribute.patch) · <a href="format-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=format-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-18. |
| Runtime flag | `FormatAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 184/186 proposal tests; web_tests: 14 tests ran as expected, 3 didn't: New failures: wpt_internal/format-attribute/idl.html, wpt_internal/format-attribute/rendering.html, wpt_internal/format-attribute/parsing.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 228 tests ran as expected (227 passed, 1 didn't), 4 didn't: 1 of them also fail without the feature. New failures: wpt_internal/format-attribute/idl.html, wpt_internal/format-attribute/parsing.html, wpt_internal/format-attribute/rendering.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 214 tests ran as expected (213 passed, 1 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `displayformat` attribute (`displayFormat` in IDL) to `<data>` and `<time>`, which shows their value formatted for the reader, behind the `FormatAttribute` runtime feature (implied by HTMLAdditions).

**What it formats**

- The attribute value is parsed as a format token list.
- `<data>` formats its `value` attribute as a number, percent, currency, unit or compact number.
- `<time>` formats its `datetime` value (the attribute, or its child text content) as a date, time, date and time, relative time or duration.

**Parsing values**

- Values are parsed with HTML's rules. Any string of digits that isn't all zeros is a year, and durations follow HTML's duration parsing rules, so repeated units add up.
- Numbers are formatted as exact decimals with the precision of the value.

**How it formats**

- Formatting uses ICU directly, with the options the spec maps to Intl, so the output matches V8's Intl objects.
- It uses number skeletons, `DateTimePatternGenerator` and `SimpleDateFormat` with a proleptic Gregorian calendar, `RelativeDateTimeFormatter`, and unit formatting joined with `ListFormatter` for durations.
- The formatting locale is the element's language, with a missing region borrowed from a `navigator.languages` entry of the same language and script, falling back to `navigator.languages[0]`.

**Unit conversion**

- The `convert` option shows a unit from the spec's conversion table in the reader's measurement system. It is converted with exact decimal arithmetic and rounded to the significant digits the author wrote.
- The system comes from the region of the first preferred language: US for the United States, Liberia and Myanmar, UK for the United Kingdom, and metric elsewhere.

**Relative times**

- Less than 24 hours away, a relative time counts seconds, minutes or hours. Further away it counts calendar days in the reader's time zone.
- It has its absolute date and time as its tooltip and accessible description, unless the author gave it a `title`.

**Rendering**

- The formatted text is rendered in place of the children from a user agent shadow root (a Text node plus a default slot hidden while formatted), so the DOM never changes.
- `innerText`, `outerText`, `Selection.toString()`, copy and find work from that text.
- It updates when `displayformat`, `value`, `datetime`, `lang` or a `<time>` element's text changes, and when an ancestor's language changes. Relative times update whenever the text is due to change, at least once a minute.
- A user agent rule, `data[displayformat], time[displayformat] { unicode-bidi: isolate }`, inside `@supports blink-feature(FormatAttribute) or blink-feature(HTMLAdditions)`, isolates the elements.

**API**

- `displayFormat` reflects the attribute, and `formattedValue` returns the formatted value.

### Not implemented yet

- Not compiled or run before publishing: the code was checked by reading only, including every ICU call against ICU 78 headers.
- The reader's regional settings in the operating system (a 24-hour clock, date order, separators, calendar, numbering system, measurement system) are not read: formatting uses the formatting locale's defaults, and convert uses the default measurement system for the region of the first preferred language.
- The rendering doesn't update when navigator.languages, the regional settings or the system time zone change until something else triggers an update; an ancestor's lang change updates one task later.
- Intl.DurationFormat is reproduced with ICU unit formatting and ListFormatter, not called; digital durations with days or large hours may differ slightly from V8.
- The hour cycle keyword (-u-hc-) is applied by changing the hour skeleton character; V8 also rewrites the resolved pattern, so leading zeros on hours can differ for some locales.
- Where Intl would throw and the spec doesn't say what happens, the element is left unformatted: values with an exponent beyond +/-1000, years after 275760, seconds with more than three fraction digits, and durations of 2^53 seconds or more.
  - Fractions of a duration finer than a millisecond are dropped.
  - A converted value with more than 21 significant digits is formatted, where Intl.NumberFormat would throw.
- The tooltip and accessible description of a relative time show its value as the datetime keyword in the default medium style does; an author's title wins over both.
- A `<data>` or `<time>` element whose children carry a slot attribute shows only its unslotted children as fallback once it has had a displayformat attribute.
- The file uses base string helpers (base::ToLowerASCII, base::IsAsciiDigit and similar) that Blink's audit_non_blink_usage presubmit doesn't list for renderer/core; it builds, but would need WTF equivalents to land.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/format-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/format-attribute.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/core/editing/element_inner_text.cc`
- `third_party/blink/renderer/core/editing/iterators/text_iterator.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/format_attribute.cc`
- `third_party/blink/renderer/core/html/format_attribute.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_data_element.cc`
- `third_party/blink/renderer/core/html/html_data_element.h`
- `third_party/blink/renderer/core/html/html_data_element.idl`
- `third_party/blink/renderer/core/html/html_time_element.cc`
- `third_party/blink/renderer/core/html/html_time_element.h`
- `third_party/blink/renderer/core/html/html_time_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/layout/hit_test_result.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/format-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/format-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/format-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/format-attribute/convert.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/copy.https.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/dates.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/durations.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/locale-pragma.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/locale.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/manual/reader-settings-manual.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/manual/user-features-manual.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/numbers.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/parsing.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/reftests/formatted-text-ref.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/reftests/formatted-text.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/relative-update.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/relative.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/rendering.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/resources/format.js`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable HTML Additions**, set it to Enabled, and restart. That one switch turns on every HTML Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=FormatAttribute
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=FormatAttribute node tools/run-tests.mjs format-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/format-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=FormatAttribute wpt_internal/format-attribute
```

## Changes since the last patch

Brought up to the reviewed spec and its 186 subtests.

**What changed**

- The attribute is now displayformat (`displayFormat` in IDL), as the spec renamed it.
- Added the convert option for unit, with the reader's measurement system and exact decimal conversion.
- Relative times 24 hours or more away now count calendar days in the reader's time zone instead of 24-hour periods.
- `innerText` and `outerText` (and `Selection.toString()`, through the DOM-tree text iterator) now return the formatted text of a formatted element that is being rendered.
- Durations are parsed with HTML's duration parsing rules ("1h 2h" is 3 hours, a T without P, seconds starting with a decimal point, and so on), and a string of fewer than four digits is a year, as HTML's rules say.
- The bidi isolation moved from a presentational hint to a user agent style sheet rule, so author rules of any specificity and revert behave as the spec's style sheet rule says.
- A relative time now has its absolute date and time as a tooltip and accessible description, and it updates when its text is due to change rather than on a fixed minute.

**Tests**

- The `wpt_internal` copies were resynced from the proposal's tests, and `edge-cases.html` was updated for the new name and extended for the new code paths.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "format-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `displayformat` attribute](https://github.com/arronei/HTML-Additions/tree/main/format-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
