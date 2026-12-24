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

Adds the `autocurrent` global attribute, the `HTMLElement.autoCurrent` IDL attribute (reflecting it limited to `page` and `section`; empty and invalid values are `page`), and the `:current-page` and `:current-section` pseudo-classes, parsed only with the feature on. A link's automatic current state is not stored: `AutocurrentLinks::AutomaticCurrentState()` works it out each time it is asked, for selector matching and for the accessibility tree. An `a` or `area` element with an `href` is a candidate link only when it is in a document tree (connected and not in a shadow tree, so a document that script creates with `createHTMLDocument` or `DOMParser` counts, and is compared with its own URL) and has an ancestor in the same tree with an `autocurrent` attribute; the nearest such ancestor is its container. A link with any `aria-current` content attribute has no state. Otherwise the link's resolved `href` is the current page (state `page`, `:current-page`) when it has no fragment and its serialization, without fragment, query and one trailing empty path segment, equals the document URL's trimmed the same way; with a `section` container it is a section (state `true`, `:current-section`) when it has no fragment, neither URL has an opaque path, the scheme, host and port match, and its trimmed path segments, other than the root alone, are a prefix of the page's. The accessibility tree exposes the state as `aria-current` (`page` or `true`) when the content attribute is absent, while the DOM and `ariaCurrent` are untouched. A document supplement, created when an element first gets the attribute (or one with it is adopted), lets documents that never use it skip the work; links are restyled, and the accessibility tree told, when `autocurrent` changes on an ancestor, when a link's `href` or `aria-current` changes, and when the document's URL or base URL changes (`Document::UpdateBaseURL`, which `SetURL` calls, so pushState, replaceState, fragment navigations, traversals and Navigation API commits are covered, as are `<base>` changes); inserted and removed links are restyled by the insertion or removal itself.

### Not implemented yet

- Links and containers in shadow trees are never candidate links: the spec excludes shadow trees (a link in a shadow tree, or a light-tree link slotted into a container in one, isn't marked), and leaves them for later (#later-shadow-trees).
- SVG `a` elements are not candidate links, as the spec says (only HTML `a` and `area`).
- Any element with an `autocurrent` attribute counts as a container, including SVG and MathML elements, which the spec doesn't address directly (it says all HTML elements may have it).
- A URL change restyles every candidate link in the document, not only those whose state changed.
- A document whose element with `autocurrent` came in some way other than an attribute change or adoption (none known) would skip the state until an attribute changes.
- Not built or run yet: checked by reading only, including the accessibility hook in `AXNodeObject::GetAriaCurrentState()` and the `HandleAttributeChanged(aria-current)` notification used to refresh it, which only manual tests cover.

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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/html/autocurrent_links.cc`
- `third_party/blink/renderer/core/html/autocurrent_links.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/author.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/examples.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/autocurrent-attribute/manual/assistive-technology-manual.html`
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

Rewritten for the proposal's current spec and tests (ae730cf). The user agent no longer writes `aria-current`: the state is worked out on demand and exposed through the new `:current-page` and `:current-section` pseudo-classes and, as `aria-current`, through the accessibility tree, so the microtask update and the set of automatically current elements are gone, and the state is current at once after every change. Only links in a document tree are candidates (shadow-tree, disconnected, template-content and document-fragment links stay unmarked, and a link leaving the document loses its state), links in script-made documents are compared with that document's URL, the query is no longer compared on either URL, and any `aria-current` attribute takes a link over. Resynced the proposal's tests (new: candidate-links-in-a-document-tree, examples, manual/) and rewrote edge-cases.html for the new model (author takeover and hand-back, removal, template contents, created and DOMParser documents, SVG links, style invalidation on URL, container, and aria-current changes, and segment matching).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "autocurrent-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
