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

Adds the application/json keyword to enctype and formenctype, behind the JsonEnctype runtime feature (implied by HTMLAdditions); the enctype, encoding and formEnctype IDL attributes return application/json for it, and no interface member is added. A JSON submission is a submitter enctype of JSON with the POST method. Right after the submit event, before the entry list is built, FormSubmission::Create fails it (a console warning, no request, no navigation, no formdata event, no new window) when the submitter's action, resolved against the document's base URL, is not a valid URL, not HTTP(S), or not same origin with the form's document (so a document with an opaque origin never submits JSON); the URL after upgrade-insecure-requests is checked as well. Otherwise the entry list is built once, in UTF-8, with the json flag: an unchecked checkbox without a value attribute makes an entry with an empty value whose JSON value is false (only during a JSON submission; FormData and the other encodings are unchanged), a checked one gets true, and Number and Range inputs get a number, or null when empty, while the entry's value is still the input's own value (a value the formatter attribute changed, such as "25.50 USD", stays a string). FormData never shows these values. The encoder follows the spec's algorithm: bracket paths (a key runs up to the first ], indexes of any size kept as base-ten strings), the set-a-JSON-value rules (a plain value for a key that holds a map goes under its empty key, a file doesn't), lists that become maps keyed by index, every gap in an array written as null, files as {type, name, body} with forgiving-base64, and JSON.stringify's output (only quotes, backslashes and control characters escaped, no < or U+2028/U+2029 escaping, lone surrogates as U+FFFD), serialized iteratively and sent as exact UTF-8 bytes with Content-Type: application/json and no parameters. A body over 128 MiB of JSON text (for example a[4294967295]) is refused and fails the submission. The navigate event of a JSON submission reuses its entry list instead of building a second one. In content's NavigationRequest, a 307 or 308 redirect of a form submission that still carries an application/json POST body, to a URL not same origin with the navigation's initiator, is a network error (ERR_UNSAFE_REDIRECT) on every hop; other redirects are unchanged.

### Not implemented yet

- Not compiled or run: checked by reading against the worktree's headers only. The redirect rule is in content/browser/renderer_host/navigation_request.cc, outside the sparse checkout's usual third_party/blink, chrome/browser and tools/metrics (the worktree's sparse set now also has content/browser/renderer_host).
- The second action check (spec step after the entry list is built) adds no code: Chromium's FormSubmission::Create resolves the action before the formdata event and requests that same URL, which already passed the first check. So a formdata listener that moves the action to another origin neither reaches it nor fails the submission: the JSON goes to the original same-origin action, where the spec fails the submission. This is Chromium's existing order for every form; the subtest "a formdata listener that moves the action to another origin does not get the JSON sent there" passes either way.
- The body limit is arbitrary (TODO: arronei in form_data_json_encoder.cc): 128 MiB of JSON text. An array of more than 64M items is refused before it is written, and a file whose base64 wouldn't fit before it is read. The formdata event has already fired when a body is refused (REQUIREMENTS.md, Ambiguities 7). Whether that is "no lower than the limit for other form submissions" is untested.
- upgrade-insecure-requests: besides the spec's check of the resolved action, the upgraded URL is checked too (TODO: arronei in form_submission.cc), so a JSON form on an http: page with upgrade-insecure-requests that posts to its own http: origin fails, where the spec would send it.
- The redirect rule keys on the navigation being a form submission with method POST, a body, and a Content-Type of application/json, which only this feature produces; it isn't gated on a base::Feature, since --enable-blink-features doesn't reach the browser process. Chromium's HSTS upgrade is an internal 307: a JSON form on an http: page posting to its own HSTS host would be upgraded to https:, another origin, and end in the network error.
- Files are read synchronously on the main thread (as a synchronous drag-and-drop read is), so a large file blocks the page while it is encoded; a read error submits an empty body. The empty file of a file input with no file selected is recognized as a backing File with an empty path, and gets the type application/octet-stream.
- Only JSON submissions pass their entry list to the navigate event. Other POST submissions still build a second entry list for it and fire formdata twice, as Chromium does today (unchanged with the feature off).
- The console warnings (fail the JSON submission) are only checked by manual/console-warning-manual.html; run_web_tests skips -manual files.
- other-proposals.optional.https.html is PRECONDITION_FAILED in content_shell with only JsonEnctype on (it needs the formatter attribute and the collector element); it should pass in the combined build.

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
- `content/browser/renderer_host/navigation_request.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/base_checkable_input_type.cc`
- `third_party/blink/renderer/core/html/forms/form_data.cc`
- `third_party/blink/renderer/core/html/forms/form_data.h`
- `third_party/blink/renderer/core/html/forms/form_data_json_encoder.cc`
- `third_party/blink/renderer/core/html/forms/form_data_json_encoder.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/loader/form_submission.cc`
- `third_party/blink/renderer/core/loader/form_submission.h`
- `third_party/blink/renderer/core/loader/frame_load_request.h`
- `third_party/blink/renderer/core/loader/frame_loader.cc`
- `third_party/blink/renderer/core/navigation_api/navigate_event_dispatch_params.cc`
- `third_party/blink/renderer/core/navigation_api/navigate_event_dispatch_params.h`
- `third_party/blink/renderer/core/navigation_api/navigation_api.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/json-enctype/README.md`
- `third_party/blink/web_tests/wpt_internal/json-enctype/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/json-enctype/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/json-enctype/body-size.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/edge-cases.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/encoding.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/files-and-serialization.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/idl.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/json-values.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/manual/console-warning-manual.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/method-and-submitter.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/other-origins.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/other-proposals.optional.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/paths.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/redirects.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/rendering.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/echo-sw.js`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/frame-csp.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/frame-windows-1252.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/frame-with.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/resources/register.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/submission.https.html`
- `third_party/blink/web_tests/wpt_internal/json-enctype/user-input.https.html`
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

Checked against the spec's new second action check (no code change; see gaps). Brought up to the reviewed spec and its 252 subtests (proposal 0b2b25c). Removed the submitunchecked attribute and submitUnchecked IDL attribute: an unchecked checkbox without a value attribute now submits false in every JSON submission. Gaps in arrays are filled with null again, and a body over the size limit is refused. A JSON submission to another origin, a non-HTTP(S) URL or an invalid URL now fails (console warning, no request, no navigation, no formdata event) instead of falling back to urlencoded. Added the redirect rule in content's NavigationRequest: a 307/308 to another origin is a network error on every hop. Keys now run up to the first ] (a[b[c] is key b[c), a plain value for a key that holds an object goes under its empty key, and lone surrogates are sent as U+FFFD (the body is converted to UTF-8 with replacement) instead of \ud800 escapes. The navigate event of a JSON submission reuses its entry list, which removes the second formdata event that failed the last run. Resynced wpt_internal byte for byte with the proposal's tests (now .https names upstream, so the rename entry is gone) and updated edge-cases.https.html.
- Number and Range entries go through the ordinary entry path, so the formatter attribute's formatting applies first; the entry is a JSON number only if its value is still the input's own value.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "json-enctype patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
