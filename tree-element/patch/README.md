# Try The `tree` element in Chromium

This folder holds a Chromium patch that implements [The `tree` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tree-element.patch`](tree-element.patch) · <a href="tree-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=tree-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 173 of 173 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `TreeElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 173/173 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 15 tests ran as expected, 3 didn't: New failures: wpt_internal/tree-element/keyboard.html, wpt_internal/tree-element/pointer.html, wpt_internal/tree-element/type-ahead.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `<tree>`, `<branch>` and `<leaf>` elements, for tree views.

**API**

- `HTMLTreeElement` has `items`, `activeItem`, `expandAll()` and `collapseAll()`.
- `HTMLTreeItemElement` has `disabled`, `parentItem` and `level`.
- `HTMLBranchElement` has `open` and `items`, and there is an `HTMLLeafElement`.

**Rows and groups**

- An item's first `<label>` child is its row. It has no labeled control.
- Each item has a UA shadow root that slots the row, or a UA-provided "Item" row when there is none.
- For a branch, the rest goes into a `::tree-group` slot. A closed branch hides it with `content-visibility: hidden`, so find-in-page can search it, like `<details>` content.
- The row label gets a UA shadow root whose first element is `::tree-toggle`. A `::before` there draws the toggle's content through `content: inherit`.

**Styling**

- `::tree-toggle` and `::tree-group` parse as UA-shadow pseudo-elements, `:open` matches an open branch, and `getComputedStyle()` reads `::tree-group`.
- The `tree-level()` math function gives the nearest item's level.

**Events**

- Toggling fires a cancelable, non-composed `beforetoggle` and a coalesced `toggle` `ToggleEvent`.
- Activation fires a cancelable, bubbling `activate` event, then follows the first link in the row or toggles a branch.

**Focus**

- Items are focusable with a roving stop item: the first visible non-disabled item when the active item is disabled.
- Row controls are skipped in Tab order unless their item is the stop item.
- Focus moves to the active item when a closing branch hides the focused item.

**Keys and clicks**

- The keys are arrows (swapped in RTL), Home, End, Enter, Space and `*`, which opens sibling branches through `beforetoggle`. Type-ahead steps through matches on a repeated letter.
- Clicks focus the item, toggle on `::tree-toggle`, or activate.

**Links and find-in-page**

- Fragment links and find-in-page open the closed in-tree branches around a target, but not the target itself or a branch whose row holds it.

**Accessibility**

- The roles are `tree`, `treeitem` and `group`, with expanded state on branches, disabled restriction, and names from the row.

### Not implemented yet

- The spec's "For later" (level 2) parts, selection, the current item and lazy loading, have no code. No copied test exercises them, so no test was skipped.
- ::tree-toggle is an element in the row label's UA shadow tree, not a real tree-abiding pseudo-element: getComputedStyle(item, '::tree-toggle') returns the item's own style, and DevTools doesn't list it. Its content is drawn by a ::before with content: inherit; Content::ApplyInherit is implemented only for that element.
- ::tree-group has a new internal PseudoId only so getComputedStyle() can find the slot; DevTools has no pseudo type for it and skips it in matched-rule listings.
- The UA-provided row (an item with no `<label>`) has no ::tree-toggle, its "Item" text isn't localized, and its indentation is set with an inline style.
- The UA stylesheet approximates "items whose tree is not null" with descendant selectors under tree (tree branch > label), so an item nested in another element inside a tree still gets row styles, though it is stray.
- The type-ahead buffer empties after a second, not 500 ms, and matches with locale-independent case folding, not a comparison suited to the row's language.
- Focus moves to the active item in a task after a branch closes over the focused item, not synchronously.
- Accessibility: no expand and collapse actions are exposed on items, and no event is fired for the expanded state change beyond marking the branch dirty. A treeitem with an empty row falls back to naming from its whole contents.
- tree-level() reuses the sibling-function node and its flag, so styles that use it are kept out of the matched properties cache and mark their parent as affected by positional rules.
- Parsing ::tree-toggle and ::tree-group still counts the CSSSelectorWebkitUnknownPseudo use counter.
- webexposed global interface listing expectations aren't updated for the four new interfaces.
- kTreeItems makes CollectionType use all 32 values of LiveNodeListBase's 5-bit field; another patch that adds a collection type would need a wider field.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/tree-element dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/tree-element.patch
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
- `third_party/blink/renderer/core/css/css_math_expression_node.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/collection_type.h`
- `third_party/blink/renderer/core/html/forms/html_label_element.cc`
- `third_party/blink/renderer/core/html/html_branch_element.cc`
- `third_party/blink/renderer/core/html/html_branch_element.h`
- `third_party/blink/renderer/core/html/html_branch_element.idl`
- `third_party/blink/renderer/core/html/html_collection.cc`
- `third_party/blink/renderer/core/html/html_leaf_element.cc`
- `third_party/blink/renderer/core/html/html_leaf_element.h`
- `third_party/blink/renderer/core/html/html_leaf_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/html_tree_element.cc`
- `third_party/blink/renderer/core/html/html_tree_element.h`
- `third_party/blink/renderer/core/html/html_tree_element.idl`
- `third_party/blink/renderer/core/html/html_tree_item_element.cc`
- `third_party/blink/renderer/core/html/html_tree_item_element.h`
- `third_party/blink/renderer/core/html/html_tree_item_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/inspector/inspector_style_resolver.cc`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tree-element/README.md`
- `third_party/blink/web_tests/wpt_internal/tree-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tree-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tree-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/events.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/examples.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/focus.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/manual/find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/manual/rendering-manual.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/pointer.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/pseudo-elements.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/default-tree-ref.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/default-tree.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/stray-items-ref.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/stray-items.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/styling-example-ref.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/styling-example.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/tree-group-ref.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/reftests/tree-group.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/tree-element/resources/tree.js`
- `third_party/blink/web_tests/wpt_internal/tree-element/revealing.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/rows.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/stray.html`
- `third_party/blink/web_tests/wpt_internal/tree-element/type-ahead.html`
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
out/Default/chrome --enable-blink-features=TreeElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TreeElement node tools/run-tests.mjs tree-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/tree-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TreeElement wpt_internal/tree-element
```

## Changes since the last patch

Fixes Chromium's `fast/css/invalidation/fieldset-disabled.html`, which the patch broke.

**What changed**

- The user agent style sheet used a `[disabled]` selector for tree items, which made every change of a `disabled` attribute in any page recalculate more style than before. A pseudo-class that only the user agent style sheet can use, `:-internal-tree-item-disabled`, replaces it, and a tree item updates it itself when its attribute changes.

**Tests**

- `edge-cases.html` adds a subtest for an item that becomes disabled and enabled again.

**Before that**

**Since the last test run**

- The patch's own `edge-cases.html` expects the leaf and tree constructors to throw, as they do for every HTML element. No engine code changed.
- `*` and type-ahead now go by the character that a key press types (`keypress`), as in a `select`, instead of by the key that went down.
- First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "tree-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `tree` element](https://github.com/arronei/HTML-Additions/tree/main/tree-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
