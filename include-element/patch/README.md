# Try The `include` element in Chromium

This folder holds a Chromium patch that implements [The `include` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`include-element.patch`](include-element.patch) · <a href="include-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=include-element), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `IncludeElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 24/36 proposal tests; web_tests: 2 tests ran as expected, 6 didn't: New failures: wpt_internal/include-element/nesting.html, wpt_internal/include-element/loading.html, wpt_internal/include-element/sanitizing.html, wpt_internal/include-element/edge-cases.html, wpt_internal/include-element/fragments.html, wpt_internal/include-element/rendering.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Not passed: Not obviously unsafe, but it inserts fetched markup into the page, so it needs a careful look. Fetches go through ThreadableLoader in CORS mode with same-origin credentials, so cross-origin content needs Access-Control-Allow-Origin and CSP (connect-src) applies; no new IPC. Default content is sanitized with the existing Sanitizer (built-in safe default, plus include/style/link and style attributes, then removeUnsafe(), which removes script, iframe, object, embed, frame, base, SVG script and use, event handlers and javascript: URLs); unsafe content runs scripts with the page's origin by design. Unverified by reading alone: that the streaming sanitizer applies the same way when parsing with an include context element, that template contents are sanitized, and that removeUnsafe() after AllowElement leaves a valid configuration (Sanitizer::isValid is DCHECKed). Script runs only from the fetch completion task (mutation and load/error events) and the error task, never during style or layout. Recursion is bounded by the repeated-URL check and the 16-level depth limit. The fetcher holds the element strongly until it is cancelled or done; the element drops the fetcher when it is disconnected. <include unsafe> lets injected markup run fetched scripts, which load under strict-dynamic CSP; needs a design decision (parser-inserted treatment, nonce, or Trusted Types). | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the include element and HTMLIncludeElement (src reflected as a URL, loading limited to eager and lazy, blocking as a DOMTokenList supporting render, unsafe as a boolean; no constructor of its own). A connected include fetches its src with a CORS request, same-origin credentials and an empty destination, decodes the body as UTF-8, and requires an ok status and a text/html MIME type. The fragment is parsed with the include as the context element; by default it is sanitized while it is parsed, as setHTML() does, with the built-in safe default configuration plus include (src, loading, blocking), style (media, blocking), link (rel, href, media, crossorigin, integrity, blocking) and style, id and class attributes, then removeUnsafe(); with unsafe it is inserted as written and its scripts run. A #fragment picks out the first element with that percent-decoded ID before the content is sanitized, or fails. The include URL is set before the content replaces the children, and load fires; failures fire error from a DOM manipulation task and keep the children. Changing or removing src restarts or cancels the load, moving a loaded include doesn't reload it, disconnecting aborts the fetch, an include whose ancestors include its URL or that has 16 include ancestors fails, loading=lazy waits for an IntersectionObserver on its element children (loading at once with none, and after the parser has added the fallback), fetches delay the document's load event, and a UA rule gives include display: contents, added to the UA sheets only once an include element exists.

### Not implemented yet

- blocking="render" is parsed and reflected but doesn't block rendering (including the spec's change to let parser-created includes in the body block the first rendering).
- Lazy loading uses the image lazy-load margin for an unknown connection type from Settings (3000px by default), without the effective-connection-type adjustment, and observes only the include's element children, not every descendant's box. With that margin, loading.html's 'a lazy include loads when its fallback is near the viewport' probably loads at once in content_shell, because its placeholder is only 300vh down.
- With an #id and without unsafe, the element is picked out of an inert parse of the whole resource, then its markup is serialized and parsed again with the sanitizer; in rare markup that round trip can differ from sanitizing the picked-out nodes.
- id, class and style are allowed as global sanitizer attributes, so they're also kept on SVG and MathML elements in sanitized content, where the spec allows them on HTML elements only.
- Sanitized content is parsed in the page's document rather than an inert one (as setHTML() does), so allowed resources such as images can start loading before insertion.
- A fragment that arrives while the parser is still adding the include's fallback children is inserted, and the parser may then add the rest of the fallback after it.
- Which CSP directive governs the request is an open issue in the spec; the request uses the fetch request context (connect-src).
- Not verified by building: the patch was written without a compiler.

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
git checkout -b incubator/include-element 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/include-element.patch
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
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_include_element.cc`
- `third_party/blink/renderer/core/html/html_include_element.h`
- `third_party/blink/renderer/core/html/html_include_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/script/script_loader.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/include-element/README.md`
- `third_party/blink/web_tests/wpt_internal/include-element/csp.html`
- `third_party/blink/web_tests/wpt_internal/include-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/include-element/fragments.html`
- `third_party/blink/web_tests/wpt_internal/include-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/include-element/loading.html`
- `third_party/blink/web_tests/wpt_internal/include-element/nesting.html`
- `third_party/blink/web_tests/wpt_internal/include-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-control.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-external.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-fragment.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/data.json`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/header.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/nested-unsafe.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/nested.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/page.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/scripted.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/self.html`
- `third_party/blink/web_tests/wpt_internal/include-element/sanitizing.html`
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
out/Default/chrome --enable-blink-features=IncludeElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=IncludeElement node tools/run-tests.mjs include-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/include-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=IncludeElement wpt_internal/include-element
```

## Changes since the last patch

Picks out the #id element before sanitizing, as the spec orders it, and keeps id and class attributes in sanitized content, as the spec now allows.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "include-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
