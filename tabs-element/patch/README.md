# Try The `tabs` element in Chromium

This folder holds a Chromium patch that implements [The `tabs` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tabs-element.patch`](tabs-element.patch) · <a href="tabs-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=tabs-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-24 on Chromium 1e0e8cc03e:** didn't pass works, memory, review; see the results page. |
| Runtime flag | `TabsElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: The page crashed while running the proposal's tests. web_tests: 3 tests ran as expected, 12 didn't: New failures: wpt_internal/tabs-element/focus.html, wpt_internal/tabs-element/pseudo-elements.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/examples.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/label.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/accessibility.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/events.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 389 tests ran as expected (387 passed, 2 didn't), 15 didn't: 3 of them also fail without the feature. New failures: wpt_internal/tabs-element/accessibility.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/label.html, wpt_internal/tabs-element/events.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/focus.html, wpt_internal/tabs-element/pseudo-elements.html, wpt_internal/tabs-element/examples.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 386 tests ran as expected (385 passed, 1 didn't), 3 didn't: 3 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0.4% overall (slowest story deep_tree_clonenode_html_1 4.9%); blink_perf.css 1.9% overall (slowest story MixinInvalidationManyShadows_html_1 144.6%). Medians of 3 rounds on a shared PC; fails above 10%. Cut short so the full build could start: blink_perf.dom ran all 3 rounds, blink_perf.css only 1 round each way. | [Details](RESULTS.md#performance) |
| Security review | Not passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `tabs` and `tab` elements behind the `TabsElement` runtime feature (implied by HTMLAdditions).

**API**

- `HTMLTabsElement` has `orientation` and `activation` (reflected, limited to known values), a live `tabs` collection of its tab children, `selectedTab` and `selectedIndex`.
- `HTMLTabElement` has `open` (the open state, with a setter that selects the tab or removes the attribute) and a reflected `disabled`.
- `:open` matches the open tab.

**Selecting a tab**

- The selected tab is worked out from the markup: the first marked `open`, else the first not disabled, else the first. Exclusivity steps run on attribute changes and insertions.
- A coalesced async `toggle` event fires at each tab whose open state changes.
- Clicking a tab label, or Enter or Space on it, selects the tab after a cancelable `beforetoggle` at the open tab and the chosen tab, then fires `change`. The keys act as the default action of `keydown`: nothing happens if it is canceled or Ctrl, Alt or Meta is held.
- Arrow keys (by orientation, swapped in RTL), Home and End move focus to another label, stopping on disabled tabs, and select its tab unless `activation` is `manual`.
- Fragment links open the closed tabs around their target. The tabs are collected first, and each is opened only if it is still a closed tab of a `tabs` element.

**`::tab-list` and `::tab-panel`**

- Both are element-backed, like `::details-content`. The `tabs` element has a UA shadow root with a `::tab-list` div and a slot for its children. Each tab has one with a slot for its label and a `::tab-panel` slot for its panel content.
- The label slot's content is laid out in `::tab-list`. `LayoutTreeBuilderTraversal` gives it `::tab-list` as its layout parent and the next tab's label as its next sibling, and `Element::AttachLayoutTree` attaches it there. The `tabs` element reattaches whenever its `::tab-list` does.
- A tab outside a `tabs` element puts all its children in the panel slot, which is `display: contents` there.

**Default styles**

- UA styles follow the spec's style sheet, with a flex `::tab-list` and a block `::tab-panel`. A closed panel is hidden with `display: none` and `content-visibility: hidden`.
- `:where()` on the display rules lets the `hidden` attribute win, and label padding is logical.
- The open label's mark is a border on the panel's side, not a box shadow.

**Parser**

- The `tabs` start tag is handled as `<details>` is (it closes an open `p`), and the `tab` and `tabs` end tags as `</details>` is, closing what is open inside them.
- As the spec says (f32ed27), `tab` and `tabs` aren't special elements for the parser, like `dialog`: another end tag such as `</span>` can close past them.

**Focus**

- Tab labels are focusable, and the selected tab's label holds the strip's place in the sequential order. `FocusController` replaces it with the strip stop: the first tab that isn't disabled when the open one is, or none.
- It starts from the strip stop when any label of the same `tabs` element has focus, to leave the strip, with no focus events at that label.
- When nothing in the open tab's panel is in the Tab order, the open tab is a panel stop, directly after the strip.
- A panel stop is focusable by script and the keyboard but not by a click, keeps focus until focus moves, matches `:focus-visible`, and draws its ring on `::tab-panel`.

**Accessibility**

- Tab labels have the `tab` role and the open tab the `tabpanel` role. A tab label has no labeled control.

### Not implemented yet

- Not built (this update included, the sixth and seventh patches too): everything was checked against the worktree's headers by reading only. The riskiest parts are the layout reparenting of tab labels into ::tab-list (layout_tree_builder_traversal.cc, Element::AttachLayoutTree, the ::tab-list reattach in Node::SetNeedsReattachLayoutTree), which no Blink code does for slotted elements yet, and the new PseudoType and PseudoId values in the exhaustive switches (css_selector.cc, rule_set.cc, selector_checker.cc, rule_invalidation_data_visitor.cc, inspector_dom_agent.cc with new DOM.pdl values tab-list and tab-panel, css_test_helpers.cc).
- When the tabs element is detached or reattached, the ::tab-list box is destroyed before the labels are detached, so the labels' boxes go through LayoutObjectChildList::DestroyLeftoverChildren rather than their own DetachLayoutTree.
- ::tab-list is a UA shadow child, so it comes after ::before, not before it (pseudo-elements.html: "::tab-list comes before ::before" fails).
- A display: contents tab label has no box of its own, so its children's boxes are placed at the end of ::tab-list rather than in tree order when they are reattached alone.
- Labels are blockified as flex items of ::tab-list when their style is computed, but a change to the ::tab-list's display type doesn't recompute their style.
- The panel stop borrows FocusableState::kKeyboardFocusableScroller (the one state that is focusable but not mouse focusable). Focusing a display: contents tab needs DisplayContentsFocusable, which is experimental (on in web tests).
- Whether a panel holds anything in the Tab order is a flat-tree walk of the panel slot on each focus check.
- Only Tab and Shift+Tab (FocusController::AdvanceFocusInDocumentOrder) know the strip stop, leaving the strip and the panel stop; other sequential searches (IME next/previous, FindAdjacentFocusableElementFrom) see the selected tab's label in its place even when it is disabled.
- Toggle events queued while parsing don't set the document's toggle-during-parsing flag as details does.
- Uses a new HTMLCollection type (kTabsTabs). The collection type bitfield in LiveNodeListBase is 5 bits wide and this makes the enum exactly 32 values, so a stacked patch that adds another collection type would overflow it.
- With the arrow keys, a canceled switch leaves focus on the label the user moved to (as the spec says).
- Accessibility: the tab labels stay children of their tabs in the accessibility tree rather than of the `tablist`. Position and set size aren't refreshed on sibling tabs when another tab's visibility or inert state changes. The role change of the open tab is reported as a role attribute change.
- A Space keydown canceled and stopped by a capture listener above the tab can't clear a press left by an earlier canceled keyup.
- `tabIndex` on a label reads style and layout without updating them, so it can be stale right after a change.
- "Tab" in the provided label isn't localized.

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
git checkout -b incubator/tabs-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/tabs-element.patch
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
- `third_party/blink/public/BUILD.gn`
- `third_party/blink/public/blink_resources.grd`
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/layout_tree_builder_traversal.cc`
- `third_party/blink/renderer/core/dom/live_node_list_base.h`
- `third_party/blink/renderer/core/dom/node.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/collection_type.h`
- `third_party/blink/renderer/core/html/forms/html_label_element.cc`
- `third_party/blink/renderer/core/html/forms/html_label_element.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_collection.cc`
- `third_party/blink/renderer/core/html/html_tab_element.cc`
- `third_party/blink/renderer/core/html/html_tab_element.h`
- `third_party/blink/renderer/core/html/html_tab_element.idl`
- `third_party/blink/renderer/core/html/html_tabs_element.cc`
- `third_party/blink/renderer/core/html/html_tabs_element.h`
- `third_party/blink/renderer/core/html/html_tabs_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/parser/html_tree_builder.cc`
- `third_party/blink/renderer/core/html/resources/tabs.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_relation_cache.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tabs-element/README.md`
- `third_party/blink/web_tests/wpt_internal/tabs-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tabs-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tabs-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/events.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/examples.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/focus.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/label.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/manual/drawing-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/manual/find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element/parsing.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/pseudo-elements.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/reftests/styled-strip-ref.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/reftests/styled-strip.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/reftests/styled-vertical-ref.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/reftests/styled-vertical.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/resources/fragment-page.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/resources/input.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element/resources/parsed-page.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/resources/tabs.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element/revealing.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/selection.html`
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
out/Default/chrome --enable-blink-features=TabsElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TabsElement node tools/run-tests.mjs tabs-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/tabs-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TabsElement wpt_internal/tabs-element
```

## Changes since the last patch

Synced to the proposal's current spec and tests over several patches.

**Seventh patch (2026-12-24): spec fabdb9c, ed71b8d and 758c9a9**

- **Provided label:** a tab with no label gets a "Tab N" label that can be focused and clicked. While it has focus, the tab is `document.activeElement` and matches `:focus`. A click, Enter or Space fires `click` at the tab, which selects it unless canceled; `tab.click()` selects nothing.
- **Keyboard:** Enter clicks on keydown; Space clicks on keyup, only if the label kept focus and neither key event was canceled, and doesn't scroll the page. This holds for normal labels too.
- **Keyboard:** the keys, Home, End and the strip's Tab stop skip tabs that can't be reached (label not rendered, inert, or not `visibility: visible`); disabled tabs still count for the keys.
- **Scrolling:** moving to a tab focuses its label without scrolling, then scrolls it to the nearest edge.
- **Find-in-page:** closed panels are searched; a match opens its tab (closed panels are `content-visibility: hidden` with no size instead of `display: none`).
- **Accessibility:** `::tab-list` is a `tablist` with `aria-orientation`; labels expose `aria-selected`, `aria-disabled`, `aria-controls` (open tab only) and position and set size counting exposed tabs; the provided label is role `tab`, and the tabpanel name follows label changes.
- **Tests:** `wpt_internal` resynced byte for byte (224 subtests).

**Sixth patch (2026-12-24): fixes from the one-off build (184/195)**

- **Crash:** `moveBefore()` on a tab hit a DCHECK in `SlotAssignmentEngine::Connected` (selection.html timed out because of it). The tab's insertion and removal hooks no longer queue its shadow root for slot recalc during an atomic move; the new `MovedFrom()` does it after the move.
- **Keyboard:** ArrowLeft and ArrowRight follow the tabs element's directionality, not the CSS `direction` property.
- **Keyboard:** a scrolling `::tab-list` is no longer a focus stop of its own, so End reaches the last label.
- **Label:** a tab with no label child gets the label the browser provides, "Tab N", laid out in `::tab-list` (fallback content of the label slot).
- **Accessibility:** the open tab is in the accessibility tree as a `tabpanel`, named from its tab label or the provided label.

**Fifth patch (2026-12-23)**

- Synced to the proposal at 60390e7: a tabs start tag is handled like a details start tag (case `HTMLTag::kTabs` in `ProcessStartTagForInBody`'s group with `kDetails`), so it closes an open p element; a tab start tag still parses like an unknown element.
- Resynced `parsing.html`, `README.md` and `REQUIREMENTS.md`, and added an edge case for a p outside button scope and a tab start tag in a paragraph.

**Fourth patch (2026-12-23)**

- Synced to the proposal at 3dda271 (210 subtests): the UA sheet takes the spec's new rules (`tabs:where([orientation=vertical i])` and `label:where(:first-of-type)`, so the hidden attribute hides a tabs element and a tab label; padding-block/padding-inline on labels; and the open label's mark is a 2px border-block-end, or border-inline-end in vertical tabs, with the padding reduced to match, instead of an inset box shadow, so it shows in forced colors and sits on the panel's side in every writing mode).
- `HTMLTreeBuilder::ProcessEndTagForInBody` handles `</tab>` and `</tabs>` in the details group (the tag lookup gives `kTab` and `kTabs` only with `TabsElement` on), so `</tab>` closes an open paragraph.
- The ancestor revealing step for tabs now re-checks, after earlier beforematch listeners have run, that the collected tab is still in a tabs element and still closed before selecting it, and goes on to the next ancestor otherwise.
- `HandleKeydown` returns early for a canceled keydown (the dispatcher already skips default handlers then; the check states the spec's rule).
- Resynced `wpt_internal` from the proposal's tests/ (focus, keyboard, parsing, rendering, revealing, manual/drawing-manual, README, REQUIREMENTS) and extended `edge-cases.html`: a beforematch listener that moves a collected tab out of its tabs element or opens it, a keydown canceled at the label for Enter and Space, and stray and out-of-tabs end tags.

**Third patch (2026-12-23)**

- Synced to the proposal's requirement-by-requirement tests (198 subtests) and the spec change that Tab never lands on a disabled tab's label: when the open tab is disabled, the strip's one stop is the first tab that isn't (or none if all are), in the open tab's place, so the open panel comes next both ways, and focusing it opens nothing.
- Implemented the `::tab-list` and `::tab-panel` pseudo-elements as the spec defines them (element-backed UA shadow parts, with the labels' boxes generated in `::tab-list`) and replaced the display: contents flex/grid stand-in in `tabs.css` with the spec's style sheet, which has no universal-bucket rules any more.
- Implemented the spec's new focus rules: leaving the strip from any label starts from the open tab's label, and the open tab is a panel stop, focusable after the strip, when nothing in its panel is in the Tab order.
- Resynced `wpt_internal` byte for byte from the proposal's tests/ (new: examples, focus, label, parsing, pseudo-elements, reftests, manual, `REQUIREMENTS.md`, `resources/input.js` and pages; this includes the approved changes to the default label's name and to `nextTask()`) and extended `edge-cases.html`: `::tab-list` hidden and restyled, labels added, restyled and removed, a tab moved into and out of a tabs element, the strip stop as disabled changes, the focused panel stop removed, and a tab with a tabindex attribute.

**Second patch (2026-12-17)**

- Fixed the renderer crash in every `wpt_internal` test (tab labels exempted from the accessibility DCHECK that a tab has no children), moved the UA rules into `tabs.css`, and implemented activation, cancelable beforetoggle on user choices, and arrow keys that stop on disabled tabs.

**One-off build fix**

- Fixed the crash its one-off build found: removing a tabs element destroyed the tab labels' boxes (built inside `::tab-list`) before their own nodes detached, so accessibility objects were left behind (DCHECK !`has_ax_object_`).
- The tabs element now detaches the labels first.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "tabs-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `tabs` element](https://github.com/arronei/HTML-Additions/tree/main/tabs-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
