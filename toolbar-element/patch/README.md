# Try Toolbar element in Chromium

This folder holds a Chromium patch that implements [Toolbar element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`toolbar-element.patch`](toolbar-element.patch) · <a href="toolbar-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=toolbar-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 169 of 200 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `ToolbarElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 169/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 6 tests ran as expected, 5 didn't: New failures: wpt_internal/toolbar-element/disabled.html, wpt_internal/toolbar-element/fields.html, wpt_internal/toolbar-element/keyboard.html, wpt_internal/toolbar-element/more-fields.html, wpt_internal/toolbar-element/more-menu.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 807 tests ran as expected, 3 didn't: 1 of them also fails with every proposal feature off, and native-picker-size, which was in the same build, causes the other two. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `toolbar` element (`HTMLToolbarElement`): one Tab stop, arrow keys, Home and End that follow the layout, a `legend`, `disabled`, `orientation` and `for`.

**API**
- `HTMLToolbarElement` with `disabled` and `htmlFor` reflected, and `orientation` and `overflow` limited to known values.
- With the flag off, `<toolbar>` stays an `HTMLUnknownElement`.

**Disabled**
- `<toolbar disabled>` turns off the form controls, fieldsets and form-associated custom elements in it, except in its first `legend` child, by extending the fieldset ancestor walk in `ListedElement`.
- A toolbar in a disabled fieldset or toolbar is disabled too: `:disabled`/`:enabled` match, and a `tabindex` doesn't make it focusable.

**Keyboard**
- One tab stop, the current item: the last used item, or where it was (a `Range`), with the radio group rule. It survives disabled and hidden.
- A `tabindex` above 0 counts as 0. Nested toolbars, the top layer and elements whose `focusgroup` makes a group or is `none` are independent; `focusgroup` on a toolbar is ignored, and a toolbar in a focus group takes no part in it. Focusable shadow hosts and their shadow controls are all items; Tab enters a host to reach the current item.
- Arrow keys follow the flex main axis, or the attribute otherwise, with `reading-flow: flex-visual` order. No wrapping, no action with modifiers or for untrusted events, scroll to nearest.
- Controls that use the keys keep them; a closed drop-down `select` gives up left, right, Home and End. Fields make their neighbors tab stops.

**for**
- A press in the toolbar while the focus is in the target moves neither focus nor selection, unless on a control that uses keys; labels too.
- Esc, as the last default action, goes back to the last focused area in the target (what last lost focus while the target had it), when nothing was closed or otherwise handled.

**Styling and accessibility**
- UA styles from #rendering (without the More menu pseudo-elements).
- Role `toolbar`, name from the legend, `aria-orientation` from the axis, `aria-controls` to the target, `aria-disabled`.

### Not implemented yet

- `overflow="menu"`: no More button, no `::overflow-button` or `::overflow-menu`, no `:open` on the toolbar; only `flex-wrap: nowrap` from the UA style. When it is done, the More button is disabled in a disabled toolbar and the menu closes.
- A skipped focusable reading-flow item hides the items inside it from Tab (shadow hosts are entered).
- A shadow host with a negative `tabindex` also hides its slotted light children; a removed last used item that was a shadow root's child, or whose place isn't on the flat tree walk, is placed only roughly.
- Nested reading-flow containers keep tree order.
- Menu items (`HTMLMenuItemElementBase`) aren't turned off by a disabled toolbar.
- The early-out count of connected toolbars is per thread, not per document.
- Items are recollected for each candidate during Tab (once per candidate, no cache across a navigation).
- Never built or run.
- Apart from the overflow menu, the failures in the patch's own web tests come from Chromium's test runner: links aren't Tab stops there, it has no Meta key, and its scroll bars take up room. The proposal's tests cover the same behavior in Chrome and pass.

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
git checkout -b incubator/toolbar-element dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/toolbar-element.patch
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
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/focusgroup_flags.cc`
- `third_party/blink/renderer/core/editing/selection_controller.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/form_control_disabled_state.cc`
- `third_party/blink/renderer/core/html/forms/html_label_element.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/forms/select_type.cc`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/html_toolbar_element.cc`
- `third_party/blink/renderer/core/html/html_toolbar_element.h`
- `third_party/blink/renderer/core/html/html_toolbar_element.idl`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/keyboard_event_manager.cc`
- `third_party/blink/renderer/core/input/mouse_event_manager.cc`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/page/focusgroup_controller_utils.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/README.md`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/current-item.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/disabled.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/element.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/fields.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/items.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/more-fields.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/more-menu.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/orientation.html`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/resources/toolbar.js`
- `third_party/blink/web_tests/wpt_internal/toolbar-element/target.html`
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
out/Default/chrome --enable-blink-features=ToolbarElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ToolbarElement node tools/run-tests.mjs toolbar-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/toolbar-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ToolbarElement wpt_internal/toolbar-element
```

## Changes since the last patch

First patch.

**Tests**
- The proposal's tests, copied into `wpt_internal/toolbar-element/`.
- Setup changes, so that the tests also work in Chromium's own test runner: links are Tab stops, Meta+Home and Meta+End go through its own input, and the scrolling areas have narrower contents. No assertion changes.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "toolbar-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Toolbar element](https://github.com/arronei/HTML-Additions/tree/main/toolbar-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
