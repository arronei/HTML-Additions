# Try JSON form submission in Chromium

This folder holds a Chromium patch that implements [JSON form submission](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`json-enctype.patch`](json-enctype.patch) · <a href="json-enctype.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=json-enctype), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `JsonEnctype` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 48/49 proposal tests; web_tests: 3 tests ran as expected, 1 didn't: New failures: wpt_internal/json-enctype/encoding.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Not passed: The spec's redirect rule is not implemented: a same-origin JSON form POST that the server answers with a 307/308 redirect to another origin is re-sent there with Content-Type: application/json and the user's cookies, without a CORS preflight. That breaks the assumption the spec's security section protects (servers treating application/json as a request another site can't make), so the patch should not ship until a browser-side navigation throttle rejects such redirects. Otherwise: JSON is only chosen for POST to an HTTP(S) URL that SecurityOrigin says is same origin with the form's document, and every other case falls back to urlencoded, which any page can already send. No new IPC; file bytes are read through the existing SyncedFileReaderAccumulator (as drag and drop does). Name parsing indexes WTF::String with bounds checks, array indexes stay decimal strings (no integer conversion, so no overflow) and lists store only their set items, so memory is in proportion to the entries whatever the indexes, the encoder uses an index-based arena (no dangling pointers when containers are replaced) and serializes iteratively, and lone surrogates are escaped so the UTF-8 body is well formed. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the application/json keyword to enctype and formenctype, and the submitunchecked attribute on <input> (reflected as submitUnchecked), behind the JsonEnctype runtime feature (implied by HTMLAdditions). The enctype, encoding and formEnctype IDL attributes return application/json for the keyword. FormSubmission sends JSON only for a POST to an HTTP(S) URL that is same origin with the form's document; then the entry list is built in UTF-8 and with the json flag, so an unchecked checkbox with submitunchecked adds an entry whose JSON value is unchecked. Entries carry an optional JSON value that FormData never shows: number and range inputs give a number (null when empty), and a checked checkbox without a value attribute gives true. A new encoder implements the spec's algorithm: names are parsed as bracket paths with indexes of any size, values are set with the list/map/repeat rules, lists keep only their set items, a list with a gap is written as an object keyed by index and one without as an array (both in index order), files become {type, name, body} with the bytes read synchronously and base64-encoded, and the result is serialized like JSON.stringify (iteratively, so deep names can't exhaust the stack). Every other case, including other origins, GET, new FormData(form) and the formdata event, is unchanged, and a JSON form to another origin submits application/x-www-form-urlencoded.

### Not implemented yet

- Not compiled or run before publishing: the code was checked by reading only.
- The redirect rule is not implemented: a 307 or 308 redirect of a JSON submission to another origin is followed with the body, not treated as a network error. Navigation redirects are handled in the browser process (a NavigationThrottle in content/chrome), outside this Blink patch.
- Files are read synchronously on the main thread (as a synchronous drag-and-drop read is), so a large file blocks the page while it is encoded; a read error submits an empty body.
- The empty file of a file input with no file selected is recognized as a backing File with an empty path, and gets the type application/octet-stream.
- In the path parser, the step that advances past the closing bracket advances past any character, as the spec text says, so a name such as a[x[[y] is parsed as a path.
- A list keeps only its set items and their indexes (as decimal strings, so any number of digits works), so memory stays in proportion to the entries; sorting by index happens once per list when it is written.
- A formdata listener sees the entry list twice in the combined build (the proposal test 'entries that a formdata listener adds or replaces submit strings' saw a second, non-JSON entry list); the cause wasn't found by reading.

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
git checkout -b incubator/json-enctype 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/json-enctype.patch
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
- `third_party/blink/renderer/core/html/forms/base_checkable_input_type.cc`
- `third_party/blink/renderer/core/html/forms/form_data.cc`
- `third_party/blink/renderer/core/html/forms/form_data.h`
- `third_party/blink/renderer/core/html/forms/form_data_json_encoder.cc`
- `third_party/blink/renderer/core/html/forms/form_data_json_encoder.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/loader/form_submission.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/json-enctype/README.md`
- `third_party/blink/web_tests/wpt_internal/json-enctype/edge-cases.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/encoding.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/idl.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/echo-sw.js`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/register.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/submission.https.html`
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
out/Default/chrome --enable-blink-features=JsonEnctype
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=JsonEnctype node tools/run-tests.mjs json-enctype
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/json-enctype/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=JsonEnctype wpt_internal/json-enctype
```

## Changes since the last patch

Follows the spec's new gap rule: indexes have no limit, gaps are never filled with null, and a list with a gap is submitted as an object keyed by index (in index order). Fixed a harness error in edge-cases.https.html (a test() after promise_setup) and updated its index cases to the new rule.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "json-enctype patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
