# Try The `tabs` element in Chromium

This folder holds a Chromium patch that implements [The `tabs` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tabs-element.patch`](tabs-element.patch) · <a href="tabs-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=tabs-element), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `TabsElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 37/51 proposal tests; web_tests: 0 tests ran as expected, 8 didn't: New failures: wpt_internal/tabs-element/selection.html, wpt_internal/tabs-element/rendering.html, wpt_internal/tabs-element/events.html, wpt_internal/tabs-element/keyboard.html, wpt_internal/tabs-element/idl.html, wpt_internal/tabs-element/revealing.html, wpt_internal/tabs-element/edge-cases.html, wpt_internal/tabs-element/accessibility.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Renderer-only DOM, style and accessibility code with no new IPC, parsing of untrusted bytes or cross-origin access. GC objects are held with Member<> and traced (the last selected tab, the pending ToggleEvent); the toggle task binds WrapPersistent(this) and is cancelled by replacing its TaskHandle, as details does. Script runs only from events dispatched outside style and layout: toggle in a posted task, change synchronously from a user click or key in a default event handler, as select does. Attribute changes made during insertion (removing a duplicate open attribute) follow details' exclusivity code. Index arithmetic in the keyboard code works on a bounds-checked HeapVector with a non-zero count. With the feature off the tags create HTMLUnknownElement and the UA styles are inside @supports blink-feature(TabsElement), so behaviour is unchanged. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the tabs and tab elements behind the TabsElement runtime feature (implied by HTMLAdditions). HTMLTabsElement has orientation (reflected, limited to horizontal/vertical), a live tabs collection of its tab children, selectedTab and selectedIndex; HTMLTabElement has open (the open state, with a setter that selects the tab or removes the attribute) and a reflected disabled. The selected tab is worked out from the markup (first marked open, else first not disabled, else first), with the exclusivity steps on attribute changes and insertions, and a coalesced async toggle event at each tab whose open state changes. Clicking a tab label, or Enter/Space on it, selects the tab and fires change at the tabs element; arrow keys (by orientation, swapped in RTL), Home and End move focus to another label and select its tab, skipping disabled tabs. Tab labels are focusable, only the open tab's label is in the sequential focus order (roving tabIndex), and a tab label has no labeled control. :open matches the open tab, fragment navigation opens the closed tabs around the target (through the ancestor revealing algorithm), the accessibility tree gives tab labels the tab role and the open tab the tabpanel role, and UA styles lay out the labels in a row (or a column for vertical tabs) with only the open tab's panel content shown. Added in the second patch: the activation attribute (auto or manual, reflected limited to known values), where manual makes the arrow keys, Home and End only move focus; the keys now stop on disabled tabs without opening them; and a user's choice fires a cancelable beforetoggle at the open tab and then at the chosen tab before the switch and its change event.

### Not implemented yet

- No ::tab-list or ::tab-panel pseudo-elements. Instead the UA styles make each tab display: contents and lay out its children directly in the tabs element (a wrapping flex row, or a two-column grid when vertical), so author styles for those pseudo-elements, and the rendering tests and CSS.supports('selector(::tab-list)') check that use them, don't work.
- Text directly inside a tab (not wrapped in an element) isn't hidden when the tab is closed, because the UA styles hide the panel's child elements, not a panel box.
- Find-in-page doesn't search or open closed tabs: their content is display: none, not hidden until found. Fragment links do open them.
- Accessibility: no tablist role for the strip (there is no ::tab-list to carry it), no aria-selected, aria-controls, aria-orientation, position-in-set or set-size, the open tabpanel isn't named by its label, and a tab without a label gets no "Tab N" name or user-agent-provided label.
- A disabled tab's label is only shown in GrayText; it isn't exposed to accessibility as disabled, though the arrow keys now stop on it.
- Toggle events queued while parsing don't set the document's toggle-during-parsing flag as details does.
- Uses a new HTMLCollection type (kTabsTabs). The collection type bitfield in LiveNodeListBase is 5 bits wide and this makes the enum exactly 32 values, so a stacked patch that adds another collection type would overflow it.
- Not verified by a build: the generated bindings for the new interfaces, the ElementType and HTMLTag enum values from html_tag_names.json5 (the json5 generators were run and produce kHTMLTabElement, kHTMLTabsElement, kTabTag, kTabsTag and kOrientationAttr), and the focus overrides on HTMLLabelElement were checked by reading only.
- With the arrow keys, a canceled switch leaves focus on the label the user moved to (an open issue in the spec).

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
git checkout -b incubator/tabs-element 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/tabs-element.patch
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
- `third_party/blink/public/BUILD.gn`
- `third_party/blink/public/blink_resources.grd`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.h`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.cc`
- `third_party/blink/renderer/core/dom/live_node_list_base.h`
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
- `third_party/blink/renderer/core/html/resources/tabs.css`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tabs-element/README.md`
- `third_party/blink/web_tests/wpt_internal/tabs-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/events.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/tabs-element/rendering.html`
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

Second patch (2026-12-17): fixed the renderer crash in every wpt_internal test (a tab label has the native tab role, and ax_node_object.cc's CanHaveChildren DCHECKs that a tab has no children; tab labels are now exempted, like checkable menu items, so their name comes from their content). Earlier the same day the tabs UA rules moved from html.css into their own sheet, tabs.css, loaded only when a tabs or tab element appears (universal-rule DCHECK). Implemented the spec's new activation attribute, cancelable beforetoggle on user choices, and arrow keys that stop on disabled tabs. Resynced wpt_internal with the proposal's tests (events.html, idl.html, keyboard.html, README.md) and added edge cases for activation values and beforetoggle listeners that move or open tabs.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "tabs-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
