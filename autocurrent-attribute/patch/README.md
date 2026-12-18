# Try The `autocurrent` attribute in Chromium

This folder holds a Chromium patch that implements [The `autocurrent` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`autocurrent-attribute.patch`](autocurrent-attribute.patch) · <a href="autocurrent-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=autocurrent-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 33 of 33 tests |
| Runtime flag | `AutocurrentAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 33/33 proposal tests; web_tests: All 5 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 157 tests ran as expected (156 passed, 1 didn't), 3 didn't: New failures: external/wpt/html/semantics/links/hyperlink-auditing/headers.optional.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 153 tests ran as expected (152 passed, 1 didn't), 2 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0.3% overall (slowest story modify_element_id_html_1 3%); blink_perf.parser -0.1% overall (slowest story not_in_button_scope_deeply_nested_html_1 2.6%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parser: URLs are resolved with the existing Document::CompleteURL and compared as KURL serializations and path strings using WTF String methods, with no raw indexing. The only new state is a GarbageCollected Supplement<Document> holding a traced HeapHashSet<Member<HTMLAnchorElementBase>>, and the microtask is bound with WrapWeakPersistent, so no dangling pointers. The update runs in a microtask, never during style or layout; it collects links into a HeapVector before setting or removing aria-current, so attribute changes can't disturb the traversal, and a re-entrancy flag keeps its own changes from counting as author changes. It only reads the document's own URL and writes aria-current on its own elements: no IPC, no fetching, nothing cross-origin, and iframes are compared with their own document's URL. All hooks are behind RuntimeEnabledFeatures::AutocurrentAttributeEnabled(). | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `autocurrent` global attribute and the `HTMLElement.autoCurrent` IDL attribute, which reflects it limited to `page` and `section` (empty and invalid values are `page`). In each document, a small supplement, created the first time an element gets the attribute, keeps the spec's set of automatically current elements and queues one microtask to update the current links. The update walks every `a` and `area` with an `href` in the document tree, finds its nearest HTML ancestor with `autocurrent`, and sets `aria-current="page"` when the resolved link is the current page (fragment and one trailing slash ignored, query compared, links with a fragment never match), or `aria-current="true"` with `section` when the link's path segments are a prefix of the page's on the same scheme, host and port. It removes only the values it set itself; an author-set, changed or removed `aria-current` takes the link over until the user agent finds it without the attribute again. Updates are queued from Document::UpdateBaseURL (which SetURL calls, so pushState, replaceState, fragment navigations, history traversal and Navigation API commits are covered, along with `<base>` changes), from link insertion and removal, and from changes to `autocurrent`, `href` and `aria-current`.

### Not implemented yet

- Documents without a window (DOMParser, `createHTMLDocument`, template contents) are never updated; the spec doesn't exempt them.
- Links and containers in shadow trees are ignored, as the spec says for now (open issue).
- SVG `a` elements are not candidate links (open issue in the spec).
- A non-special URL with an empty path (such as `foo://host`) is treated as having an opaque path for section matching.
- Not built or run yet: the code was checked by reading only, including the generated `[ReflectOnly]` getter, which relies on the new `page` and `section` entries in keywords.json5.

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
git checkout -b incubator/autocurrent-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/autocurrent-attribute.patch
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
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/html/autocurrent_links.cc`
- `third_party/blink/renderer/core/html/autocurrent_links.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_anchor_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/author.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/matching.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/updates.html`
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
out/Default/chrome --enable-blink-features=AutocurrentAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=AutocurrentAttribute node tools/run-tests.mjs autocurrent-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=AutocurrentAttribute wpt_internal/autocurrent-attribute
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "autocurrent-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
