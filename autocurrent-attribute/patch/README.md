# Try The `autocurrent` attribute in Chromium

This folder holds a Chromium patch that implements [The `autocurrent` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`autocurrent-attribute.patch`](autocurrent-attribute.patch) · <a href="autocurrent-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=autocurrent-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-17. |
| Runtime flag | `AutocurrentAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 74/75 proposal tests; web_tests: 5 tests ran as expected, 2 didn't: New failures: wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html, wpt_internal/autocurrent-attribute/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 158 tests ran as expected (157 passed, 1 didn't), 5 didn't: 1 of them also fail without the feature. New failures: wpt_internal/autocurrent-attribute/edge-cases.html, wpt_internal/autocurrent-attribute/candidate-links-in-a-document-tree.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 154 tests ran as expected (153 passed, 1 didn't), 2 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `autocurrent` global attribute, which marks the links to the current page and section without the author writing `aria-current`.

**API**

- `HTMLElement.autoCurrent` reflects the attribute, limited to `page` and `section`. Empty and invalid values are `page`.
- The `:current-page` and `:current-section` pseudo-classes are parsed only with the feature on.

**Which links are candidates**

- An `a` or `area` element with an `href`, in a document tree, that has an ancestor in the same tree with an `autocurrent` attribute. The nearest such ancestor is its container.
- In a document tree means connected and not in a shadow tree. A document that script creates with `createHTMLDocument` or `DOMParser` counts, and is compared with its own URL.
- A link with any `aria-current` content attribute has no state.

**Current page**

- The state is `page`, matching `:current-page`, when the link's resolved `href` has no fragment and equals the document's URL. Both are compared without fragment, query and one trailing empty path segment.

**Current section**

- With a `section` container, a link can also have the state `true`, matching `:current-section`.
- That needs no fragment, no opaque path in either URL, and the same scheme, host and port. The link's trimmed path segments, other than the root alone, must be a prefix of the page's.

**Accessibility**

- The accessibility tree exposes the state as `aria-current` (`page` or `true`) when the content attribute is absent. The DOM and `ariaCurrent` are untouched.

**Keeping it up to date**

- The state is not stored. `AutocurrentLinks::AutomaticCurrentState()` works it out each time it is asked, for selector matching and for the accessibility tree.
- Links are restyled, and the accessibility tree told, when `autocurrent` changes on an ancestor, when a link's `href` or `aria-current` changes, and when the document's URL or base URL changes.
- URL changes are caught in `Document::UpdateBaseURL`, which `SetURL` calls. That covers `pushState`, `replaceState`, fragment navigations, traversals, Navigation API commits and `<base>` changes.
- Inserted and removed links are restyled by the insertion or removal itself.
- A document supplement, created when an element first gets the attribute (or one with it is adopted), lets documents that never use it skip the work.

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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/autocurrent-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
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

Rewritten for the proposal's current spec and tests (ae730cf).

**What changed**

- The user agent no longer writes `aria-current`: the state is worked out on demand and exposed through the new `:current-page` and `:current-section` pseudo-classes and, as `aria-current`, through the accessibility tree, so the microtask update and the set of automatically current elements are gone, and the state is current at once after every change.
- Only links in a document tree are candidates (shadow-tree, disconnected, template-content and document-fragment links stay unmarked, and a link leaving the document loses its state), links in script-made documents are compared with that document's URL, the query is no longer compared on either URL, and any `aria-current` attribute takes a link over.

**Tests**

- Resynced the proposal's tests (new: candidate-links-in-a-document-tree, examples, manual/) and rewrote `edge-cases.html` for the new model (author takeover and hand-back, removal, template contents, created and DOMParser documents, SVG links, style invalidation on URL, container, and aria-current changes, and segment matching).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "autocurrent-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `autocurrent` attribute](https://github.com/arronei/HTML-Additions/tree/main/autocurrent-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
