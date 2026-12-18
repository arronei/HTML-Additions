# Try The `format` attribute in Chromium

This folder holds a Chromium patch that implements [The `format` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`format-attribute.patch`](format-attribute.patch) · <a href="format-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=format-attribute), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `FormatAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 46/50 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/format-attribute/edge-cases.html, wpt_internal/format-attribute/dates.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC, no script during style or layout, nothing cross-origin. The format attribute and datetime/value strings are parsed in C++ over std::string_view with explicit bounds checks (no raw pointer arithmetic); digit runs are capped so int64 arithmetic can't overflow, exponents are limited to +/-1000 and fraction digits clamped to 0-100 so a short attribute can't request a huge formatted string, and dates outside the ECMAScript range are rejected before ICU sees them. ICU objects are owned by std::unique_ptr; the renderer object is Oilpan-managed (Member/WeakPersistent), its timer is a HeapTaskRunnerTimer, and the shadow tree is only changed from attribute/children/insertion callbacks or a posted task, never during style recalc. The formatted value exposes only navigator.languages, the default time zone and the current time, which script can already read. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the format attribute to <data> and <time>, behind the FormatAttribute runtime feature (implied by HTMLAdditions). The attribute value is parsed as a format token list; <data> formats its value attribute as a number, percent, currency, unit or compact number, and <time> formats its datetime value (the datetime attribute, or its own text) as a date, time, date and time, relative time or duration. Formatting uses ICU directly (number skeletons, DateTimePatternGenerator and SimpleDateFormat with a proleptic Gregorian calendar, RelativeDateTimeFormatter, and unit formatting joined with ListFormatter for durations), with the options the spec maps to Intl, so the output matches V8's Intl objects. Numbers are formatted as exact decimals with the precision of the value. The formatting locale is the element's language, with a missing region borrowed from a navigator.languages entry of the same language and script, falling back to navigator.languages[0]. The formatted text is rendered in place of the children from a user agent shadow root (a Text node plus a default slot hidden while formatted), so the DOM never changes; it updates when format, value, datetime, lang or a <time> element's text changes, when an ancestor's language changes, and once a minute for relative times. A presentational hint gives data[format] and time[format] unicode-bidi: isolate. format reflects the attribute and formattedValue returns the formatted value.

### Not implemented yet

- Not compiled or run before publishing: the code was checked by reading only, including every ICU call against ICU 78 headers.
- Intl.DurationFormat is reproduced with ICU unit formatting and ListFormatter, not called; output for a zero duration is left unformatted (the element shows its fallback), and digital durations with days or large hours may differ slightly from V8.
- The hour cycle keyword (-u-hc-) is applied by changing the hour skeleton character; V8 also rewrites the resolved pattern, so leading zeros on hours can differ for some locales.
- Values with an exponent beyond +/-1000, years after 275760, and duration components of more than 9 digits are left unformatted.
- Seconds with more than three fractional digits are treated as invalid, as in a valid time string, though HTML's parsing rules accept them.
- The rendering doesn't update when navigator.languages or the system time zone changes until something else triggers an update; an ancestor's lang change updates one task later.
- No tooltip or accessible description with the absolute date of a relative time.
- innerText still returns the children's text, not the formatted value (an open issue in the spec).
- A <data> or <time> element whose children carry a slot attribute shows only its unslotted children as fallback once it has had a format attribute.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/format-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/format-attribute.patch
```

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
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
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/format-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/format-attribute/dates.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/durations.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/locale.html`
- `third_party/blink/web_tests/wpt_internal/format-attribute/numbers.html`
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

Dates and times now match Intl.DateTimeFormat's spacing: the ICU output's U+202F before AM/PM and U+2009 between date and time (zh) are replaced with a plain space, as V8 does (https://crbug.com/1414292). The spec changes since the first patch are open issues only, so nothing else changed.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "format-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
