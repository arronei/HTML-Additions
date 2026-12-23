# Try The `highlight` attribute in Chromium

This folder holds a Chromium patch that implements [The `highlight` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`highlight-attribute.patch`](highlight-attribute.patch) · <a href="highlight-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=highlight-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `HighlightAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 12/27 proposal tests; web_tests: 3 tests ran as expected, 8 didn't: New failures: wpt_internal/highlight-attribute/token-pseudo-element.html, wpt_internal/highlight-attribute/reftests/dynamic.html, wpt_internal/highlight-attribute/reftests/unknown-language.html, wpt_internal/highlight-attribute/reftests/javascript.html, wpt_internal/highlight-attribute/reftests/css.html, wpt_internal/highlight-attribute/reftests/json.html, wpt_internal/highlight-attribute/reftests/html.html, wpt_internal/highlight-attribute/reftests/typescript.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Only a reflected DOMString attribute (generated bindings, no C++ parsing) and a getter that returns a constant list of strings. No untrusted input parsed in C++, no new pointers or GC members, no IPC, no script during style or layout, nothing cross-origin; the frozen array is cached per CSS namespace object, so per window. | [Details](RESULTS.md#security-review) |

## What the patch implements

A first, deliberately small patch for the highlight attribute. It adds the `highlight` content attribute, reflected as a DOMString by `HTMLElement.highlight` on every HTML element, and the read-only `CSS.highlightLanguages` attribute, which returns the same frozen, sorted, lowercase array each time (`css`, `html`, `javascript`, `js`, `json`, `ts`, `typescript`). Both are gated on the HighlightAttribute runtime feature, implied by HTMLAdditions; with it off nothing changes. Tokenizing and the `::token()` pseudo-element are not implemented yet, so code is not highlighted.

### Not implemented yet

- No tokenizers: `<code highlight>` text is not split into tokens and nothing is painted differently, so the reftests in `reftests/` fail.
- No `::token(name[, language])` pseudo-element: no selector parsing, `CSS.supports(selector(::token(...)))`, style resolution, highlight inheritance or painting, so `token-pseudo-element.html` fails.
- No default theme (UA colors per category that follow `color-scheme`).
- No re-highlighting of editable code as the user types, and no handling of `<script>`/`<style>` contents inside highlighted HTML.
- `CSS.highlightLanguages` lists the names the spec requires even though none is highlighted yet, so pages that feature-detect with it will skip their own highlighter. It should list only languages that actually have a tokenizer.
- `webexposed/global-interface-listing` baselines (non-stable) are not updated for the new `HTMLElement.highlight` and `CSS.highlightLanguages` members.
- Not built: `[SameObject, SaveSameObject]` on a namespace attribute is modelled on `PerformanceObserver.supportedEntryTypes` (a static attribute), checked by reading the bindings generator only.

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
git checkout -b incubator/highlight-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/highlight-attribute.patch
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
- `third_party/blink/renderer/core/css/css.idl`
- `third_party/blink/renderer/core/css/dom_window_css.cc`
- `third_party/blink/renderer/core/css/dom_window_css.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/dom.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/css.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/html.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/javascript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/javascript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/json.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/typescript-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/typescript.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/unknown-language-ref.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/reftests/unknown-language.html`
- `third_party/blink/web_tests/wpt_internal/highlight-attribute/token-pseudo-element.html`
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
out/Default/chrome --enable-blink-features=HighlightAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=HighlightAttribute node tools/run-tests.mjs highlight-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/highlight-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=HighlightAttribute wpt_internal/highlight-attribute
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "highlight-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
