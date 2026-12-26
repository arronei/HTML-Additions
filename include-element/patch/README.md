# Try The `include` element in Chromium

This folder holds a Chromium patch that implements [The `include` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`include-element.patch`](include-element.patch) · <a href="include-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=include-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Built; passed 194 of 195 tests.** See the Checks table and the results page. |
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
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `include` element, which fetches an HTML fragment and puts it in the page, sanitized unless the author says `unsafe`.

**API**

- `HTMLIncludeElement` has an `[HTMLConstructor]` constructor, so customized built-ins can extend it.
- `src` is reflected as a URL, `loading` is limited to `eager` and `lazy`, `blocking` is a `DOMTokenList` supporting `render`, and `unsafe` is a boolean.

**Fetching**

- A connected include fetches its `src` with a CORS request, same-origin credentials and an empty destination.
- The body is decoded with UTF-8 decode: a UTF-8 BOM is removed, and a UTF-16 BOM is not honored.
- It requires an ok status, a body (204 and 205 fail) and a `text/html` MIME type.
- Fetches delay the document's load event.

**Sanitizing**

- Without `unsafe`, the resource is parsed with the include as the context element in an inert document. The `#id` element is picked out, or the include fails, and the result is sanitized.
- The configuration is the built-in safe default plus `include` (`src`, `loading`, `blocking`), `style` (`media`, `blocking`), `link` (`rel`, `href`, `media`, `crossorigin`, `integrity`, `blocking`), and `style`, `id` and `class` per HTML element only, then `removeUnsafe()`.

**Styles from another origin**

- If the response URL's origin isn't the document's, every `style` and `link` in the sanitized fragment is scoped to its include, and clones keep the flag.
- Its sheet, `@import`s included, applies as if inside an implicit `@scope` rooted at the owner's nearest include ancestor, or nothing without one.

**`unsafe`**

- The fragment is inserted as written and its scripts run. They count as parser-inserted for CSP, so `'strict-dynamic'` doesn't vouch for them. Clones don't carry that.

**Inserting and reloading**

- The include URL is set before the content replaces the children (one replace-all), then `load` fires. Failures fire `error` from a DOM manipulation task and keep the children.
- Setting `src` (even to the same value), changing or removing it restarts or cancels the load. Moving a loaded include doesn't reload it, and disconnecting aborts the fetch.
- An include fails when an ancestor include last inserted the same whole URL, or when it has 16 include ancestors.

**`blocking` and `loading`**

- `blocking="render"` adds the include to the render-blocking set before `<body>`. For an include the document's parser created, it does so until the document's first rendering, throttling lifecycle updates again if they had begun.
- `loading="lazy"` waits until a box of any descendant (text included) is within the lazy-image margin of the viewport, checked after each rendering update. It loads at once when no descendant has a box.

**Default style**

- `html.css` gives `include` `display: contents`, behind `@supports blink-feature(IncludeElement) or blink-feature(HTMLAdditions)`.

### Not implemented yet

- Blink has no render-blocking timeout, so a parser-created render-blocking include whose response never ends holds the first rendering until the fetch fails.
- "Not yet rendered" is read as "the frame hasn't painted" (PaintTiming's first eligible-to-paint time), which a frame that is later render-throttled can reset.
- Lazy loading measures descendants' boxes against this frame's viewport, not the top-level viewport that lazy images use, and walks the fallback after each rendering update while it waits.
- An error task from an earlier update unblocks rendering only if no later update is in progress, where the spec's "finish the include" would unblock it anyway.
- Unsafe content is parsed in the page's document, not an inert one (so custom elements upgrade as before), so with #id, elements outside the target such as images can start loading.
- Scoping covers style rules and @imports. At-rules with global names, such as @font-face and @keyframes, still apply to the whole page (an open issue in the spec). An author's own prelude-less @scope inside a scoped sheet is rooted at the style element's parent.
- Inserting as the fragment arrives (optional in the spec) isn't done: the whole response is inserted at once.
- Fragment navigation to an element inside an include that loads later happens when the include loads, unless the user has scrolled, the scroll position was restored from history, or the URL has changed. As with any fragment navigation, focus moves away from a field the user was typing in. It isn't done for a link clicked after the page has loaded, or for a text fragment (`:~:text=`).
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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/include-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/include-element.patch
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
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_style_sheet.cc`
- `third_party/blink/renderer/core/css/css_style_sheet.h`
- `third_party/blink/renderer/core/css/resolver/scoped_style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/rule_set.h`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.cc`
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

If the page's URL names an element inside an include that loads later, the page now scrolls to it, and it matches `:target`, when the include loads.

Brought up to the spec and the 194-subtest tests of 37b8e86.

**What changed**

- New:
  - Scoped style sheets for sanitized fragments from another origin.
  - blocking="render" that really blocks the first rendering for parser-created includes.
  - Lazy loading that watches every descendant's box, text included, and loads at once with none.
  - An [HTMLConstructor] constructor.
  - style, id and class allowed on HTML elements only.
- Fixed:
  - sanitized content is parsed and picked in an inert document and sanitized as a tree, instead of a re-serialized #id target parsed with a streaming sanitizer in the page's document.
  - A UTF-16 byte order mark is no longer honored.
  - A 204 or 205 response fails.
  - Setting src to its current value loads again.
  - The repeated-include check compares whole URLs, fragments included.
  - blocking tokens match ASCII case-insensitively.
  - The lazy margin follows the effective connection type as for images.
  - The UA rule moved to `html.css` behind `@supports`.
- Checked and already right: clones of an unsafe include's scripts don't carry "from an include".
- Synced with 0f15b23: a lazy include doesn't block rendering while it waits, which the spec now says too, so that deviation is gone (one new render-blocking subtest).

**Tests**

- `wpt_internal` resynced from tests/, and `edge-cases.html` extended.

**Since then**

- Includes that came in a fragment from another origin load without credentials and without the HTTP cache, also when they are cloned or moved, or are nested deeper.
- Not compiled yet.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "include-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `include` element](https://github.com/arronei/HTML-Additions/tree/main/include-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
