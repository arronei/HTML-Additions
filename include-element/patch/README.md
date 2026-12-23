# Try The `include` element in Chromium

This folder holds a Chromium patch that implements [The `include` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`include-element.patch`](include-element.patch) · <a href="include-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=include-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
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
| Works: the proposal's tests and the patch's own tests pass | Not passed: 34/36 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/include-element/loading.html, wpt_internal/include-element/sanitizing.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Not passed: Not obviously unsafe, but it inserts fetched markup into the page, so it needs a careful look. Fetches go through ThreadableLoader in CORS mode with same-origin credentials, so cross-origin content needs Access-Control-Allow-Origin and CSP (connect-src) applies; no new IPC. Default content is sanitized with the existing Sanitizer (built-in safe default, plus include/style/link and style attributes, then removeUnsafe(), which removes script, iframe, object, embed, frame, base, SVG script and use, event handlers and javascript: URLs); unsafe content runs scripts with the page's origin by design. Unverified by reading alone: that the streaming sanitizer applies the same way when parsing with an include context element, that template contents are sanitized, and that removeUnsafe() after AllowElement leaves a valid configuration (Sanitizer::isValid is DCHECKed). Script runs only from the fetch completion task (mutation and load/error events) and the error task, never during style or layout. Recursion is bounded by the repeated-URL check and the 16-level depth limit. The fetcher holds the element strongly until it is cancelled or done; the element drops the fetcher when it is disconnected. <include unsafe> lets injected markup run fetched scripts, which load under strict-dynamic CSP; needs a design decision (parser-inserted treatment, nonce, or Trusted Types). | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the include element and HTMLIncludeElement ([HTMLConstructor] constructor, so customized built-ins can extend it; src reflected as a URL, loading limited to eager and lazy, blocking as a DOMTokenList supporting render, unsafe as a boolean). A connected include fetches its src with a CORS request, same-origin credentials and an empty destination, decodes the body with UTF-8 decode (a UTF-8 BOM is removed, a UTF-16 BOM is not honored), and requires an ok status, a body (204 and 205 fail) and a text/html MIME type. Without unsafe, the resource is parsed with the include as the context element in an inert document, the #id element is picked out (or the include fails), and the result is sanitized with the include sanitizer configuration: the built-in safe default plus include (src, loading, blocking), style (media, blocking), link (rel, href, media, crossorigin, integrity, blocking), and style, id and class per HTML element only, then removeUnsafe(). If the response URL's origin isn't the document's, every style and link in the sanitized fragment is scoped to its include: its sheet, @imports included, applies as if inside an implicit @scope rooted at the owner's nearest include ancestor (nothing without one), and clones keep the flag. With unsafe, the fragment is inserted as written, its scripts run and count as parser-inserted for CSP, so 'strict-dynamic' doesn't vouch for them; clones don't carry that. The include URL is set before the content replaces the children (one replace-all), then load fires; failures fire error from a DOM manipulation task and keep the children. Setting src (even to the same value), changing or removing it restarts or cancels the load, moving a loaded include doesn't reload it, disconnecting aborts the fetch, and an include fails when an ancestor include last inserted the same whole URL or it has 16 include ancestors. blocking="render" adds the include to the render-blocking set before <body>, or, for an include the document's parser created, until the document's first rendering, throttling lifecycle updates again if they had begun. loading="lazy" waits until a box of any descendant (text included) is within the lazy-image margin of the viewport, checked after each rendering update, and loads at once when no descendant has a box. Fetches delay the document's load event, and html.css gives include display: contents behind @supports blink-feature(IncludeElement) or blink-feature(HTMLAdditions).

### Not implemented yet

- A lazy include doesn't block rendering while it waits for its fallback, only once it starts fetching (by then the page has been rendered, so in practice never). The spec blocks first, but nothing can come near the viewport of a page that isn't rendered and Blink has no render-blocking timeout (the tests' ambiguity 3).
- Blink has no render-blocking timeout, so a parser-created render-blocking include whose response never ends holds the first rendering until the fetch fails.
- "Not yet rendered" is read as "the frame hasn't painted" (PaintTiming's first eligible-to-paint time), which a frame that is later render-throttled can reset.
- Lazy loading measures descendants' boxes against this frame's viewport, not the top-level viewport that lazy images use, and walks the fallback after each rendering update while it waits.
- An error task from an earlier update unblocks rendering only if no later update is in progress, where the spec's "finish the include" would unblock it anyway.
- Unsafe content is parsed in the page's document, not an inert one (so custom elements upgrade as before), so with #id, elements outside the target such as images can start loading.
- Scoping covers style rules and @imports. At-rules with global names, such as @font-face and @keyframes, still apply to the whole page (an open issue in the spec). An author's own prelude-less @scope inside a scoped sheet is rooted at the style element's parent.
- Inserting as the fragment arrives (optional in the spec) isn't done: the whole response is inserted at once.
- Fragment navigation to an element inside an include that loads later (fragment-navigation.tentative.https.html) isn't implemented; the spec has no step for it.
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
- `third_party/blink/renderer/core/css/css_style_sheet.cc`
- `third_party/blink/renderer/core/css/css_style_sheet.h`
- `third_party/blink/renderer/core/css/resolver/scoped_style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/rule_set.h`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_include_element.cc`
- `third_party/blink/renderer/core/html/html_include_element.h`
- `third_party/blink/renderer/core/html/html_include_element.idl`
- `third_party/blink/renderer/core/html/html_link_element.cc`
- `third_party/blink/renderer/core/html/html_link_element.h`
- `third_party/blink/renderer/core/html/html_style_element.cc`
- `third_party/blink/renderer/core/html/html_style_element.h`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/loader/render_blocking_resource_manager.cc`
- `third_party/blink/renderer/core/loader/render_blocking_resource_manager.h`
- `third_party/blink/renderer/core/script/script_loader.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/include-element/README.md`
- `third_party/blink/web_tests/wpt_internal/include-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/include-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/include-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/include-element/csp-allowlist.html`
- `third_party/blink/web_tests/wpt_internal/include-element/csp-connect-src.tentative.html`
- `third_party/blink/web_tests/wpt_internal/include-element/csp.html`
- `third_party/blink/web_tests/wpt_internal/include-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/include-element/fragment-navigation.tentative.https.html`
- `third_party/blink/web_tests/wpt_internal/include-element/fragments.html`
- `third_party/blink/web_tests/wpt_internal/include-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/include-element/in-flight.https.html`
- `third_party/blink/web_tests/wpt_internal/include-element/inserting.html`
- `third_party/blink/web_tests/wpt_internal/include-element/interactions.html`
- `third_party/blink/web_tests/wpt_internal/include-element/lazy.html`
- `third_party/blink/web_tests/wpt_internal/include-element/load-event.https.html`
- `third_party/blink/web_tests/wpt_internal/include-element/loading.html`
- `third_party/blink/web_tests/wpt_internal/include-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/include-element/nesting.html`
- `third_party/blink/web_tests/wpt_internal/include-element/parsing.html`
- `third_party/blink/web_tests/wpt_internal/include-element/render-blocking.https.html`
- `third_party/blink/web_tests/wpt_internal/include-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/include-element/request.https.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-clone.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-control.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-external.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-fragment.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/csp-late.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/cycle-a.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/cycle-b.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/data.json`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/empty.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/fragment.txt`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/header.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/items.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/nested-unsafe.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/nested.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/page.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/parts.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/scripted.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/self.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/sheet.css`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/sw/control.js`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/sw/host-windows-1252.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/sw/host.html`
- `third_party/blink/web_tests/wpt_internal/include-element/resources/sw/worker.js`
- `third_party/blink/web_tests/wpt_internal/include-element/response.html`
- `third_party/blink/web_tests/wpt_internal/include-element/sanitizing.html`
- `third_party/blink/web_tests/wpt_internal/include-element/scoped-styles.html`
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

Brought up to the spec and the 194-subtest tests of 37b8e86. New: scoped style sheets for sanitized fragments from another origin; blocking="render" that really blocks the first rendering for parser-created includes; lazy loading that watches every descendant's box, text included, and loads at once with none; an [HTMLConstructor] constructor; style, id and class allowed on HTML elements only. Fixed: sanitized content is parsed and picked in an inert document and sanitized as a tree, instead of a re-serialized #id target parsed with a streaming sanitizer in the page's document; a UTF-16 byte order mark is no longer honored; a 204 or 205 response fails; setting src to its current value loads again; the repeated-include check compares whole URLs, fragments included; blocking tokens match ASCII case-insensitively; the lazy margin follows the effective connection type as for images; the UA rule moved to html.css behind @supports. Checked and already right: clones of an unsafe include's scripts don't carry "from an include". wpt_internal resynced from tests/, and edge-cases.html extended.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "include-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
