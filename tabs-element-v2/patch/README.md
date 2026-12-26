# Try The `tabs` element, version 2 in Chromium

This folder holds a Chromium patch that implements [The `tabs` element, version 2](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tabs-element-v2.patch`](tabs-element-v2.patch) · <a href="tabs-element-v2.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=tabs-element-v2), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 300 of 300 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `TabsElementV2` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 300/300 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 12 tests ran as expected, 3 didn't: New failures: wpt_internal/tabs-element-v2/examples.html, wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/keyboard.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 421 tests ran as expected, 7 didn't: 4 of them also fail without the feature. New failures: wpt_internal/tabs-element-v2/focus.html, wpt_internal/tabs-element-v2/examples.html, wpt_internal/tabs-element-v2/keyboard.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 409 tests ran as expected, 4 didn't: 4 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `tabs`, `tabstrip`, `tab`, `tabpanels` and `tabpanel` elements, gated on `TabsElementV2`, implied by HTMLAdditions.

**Elements and state**

- The interfaces are `HTMLTabsElement`, `HTMLTabStripElement`, `HTMLTabElement` and `HTMLTabPanelElement`. `tabpanels` uses `HTMLElement`.
- There is one explicitly selected tab per `tabs` element, with a per-tab default flag (copied on clone), reflected as `selected` and `active` attributes.

**Events**

- `toggle` events are coalesced on the DOM manipulation task source.
- The user's choice fires a cancelable `beforetoggle` and a bubbling `change` event.

**Keyboard and focus**

- Arrow, Home and End keys, Enter and Space work.
- The strip is a single Tab stop and can be left from any tab, and panels have stops.
- Fragment links and find-in-page select an inactive panel's tab.

**Parser, styles and accessibility**

- Parser rules make, reopen and sort the wrappers.
- UA styles are under `@supports`.
- The roles are `tablist`, `tab` and `tabpanel`.

### Not implemented yet

- The tab role doesn't expose aria-controls, aria-disabled, aria-orientation, or position in set; a panel's accessible name may not update when its tab's text changes until the panel is otherwise invalidated.
- An inactive panel's content is hidden only by the UA `content-visibility: hidden`; an author rule that overrides content-visibility shows it and makes it focusable (the panel itself stays unfocusable and unexposed).
- Try to scroll to the fragment doesn't retry while the target is in a panel whose tab hasn't been parsed yet; it relies on the fragment being processed after parsing.
- Leaving the strip is implemented only in sequential focus navigation (Tab and Shift+Tab); spatial navigation and other focus movers don't skip the other tabs.
- The panel-stop check walks the panel's subtree each time focusability is asked; there is no cache.
- The tabs and panels collections walk the tabs element's whole subtree, panel content included.
- Every tabpanel gets a display-lock context marked as a details slot so find-in-page can reveal it; revealing a panel reports itself as `revealed_details`, so it counts in the details use counters.
- Level 2 parts of the proposal get no code.
- At the parser's maximum tree depth, a parser-made tab strip is dropped (content is lost, no crash).
- Position in set and set size follow reading-flow order.
- tabIndex and the strip stop read layout without updating it, so they can be stale before the next layout.
- A selection change marks every tab dirty for accessibility, which is quadratic in the number of tabs.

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
git checkout -b incubator/tabs-element-v2 dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/tabs-element-v2.patch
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
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.cc`
- `third_party/blink/renderer/core/dom/live_node_list_base.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/collection_type.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_collection.cc`
- `third_party/blink/renderer/core/html/html_tab_element.cc`
- `third_party/blink/renderer/core/html/html_tab_element.h`
- `third_party/blink/renderer/core/html/html_tab_element.idl`
- `third_party/blink/renderer/core/html/html_tab_panel_element.cc`
- `third_party/blink/renderer/core/html/html_tab_panel_element.h`
- `third_party/blink/renderer/core/html/html_tab_panel_element.idl`
- `third_party/blink/renderer/core/html/html_tab_panels_element.cc`
- `third_party/blink/renderer/core/html/html_tab_panels_element.h`
- `third_party/blink/renderer/core/html/html_tab_strip_element.cc`
- `third_party/blink/renderer/core/html/html_tab_strip_element.h`
- `third_party/blink/renderer/core/html/html_tab_strip_element.idl`
- `third_party/blink/renderer/core/html/html_tabs_element.cc`
- `third_party/blink/renderer/core/html/html_tabs_element.h`
- `third_party/blink/renderer/core/html/html_tabs_element.idl`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/parser/html_construction_site.cc`
- `third_party/blink/renderer/core/html/parser/html_construction_site.h`
- `third_party/blink/renderer/core/html/parser/html_element_stack.cc`
- `third_party/blink/renderer/core/html/parser/html_element_stack.h`
- `third_party/blink/renderer/core/html/parser/html_tree_builder.cc`
- `third_party/blink/renderer/core/html/parser/html_tree_builder.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.h`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/README.md`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/events.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/examples.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/focus.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/idl.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/manual/drawing-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/manual/find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/pairing.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/parsing.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-bottom-ref.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-bottom.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-strip-ref.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-strip.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-vertical-ref.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/reftests/styled-vertical.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/rendering.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/resources/fragment-late-page.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/resources/fragment-page.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/resources/input.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/resources/streaming-page.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/resources/tabs.js`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/revealing.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element-v2/selection.html`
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
out/Default/chrome --enable-blink-features=TabsElementV2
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TabsElementV2 node tools/run-tests.mjs tabs-element-v2
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/tabs-element-v2/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TabsElementV2 wpt_internal/tabs-element-v2
```

## Changes since the last patch

First patch.

**Since the last test run**

- The tests hold modifier keys in a way that also works in Chromium's own test runner. No engine code changed.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "tabs-element-v2 patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `tabs` element, version 2](https://github.com/arronei/HTML-Additions/tree/main/tabs-element-v2) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
