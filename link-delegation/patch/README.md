# Try Link delegation in Chromium

This folder holds a Chromium patch that implements [Link delegation](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`link-delegation.patch`](link-delegation.patch) · <a href="link-delegation.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=link-delegation), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 157 of 159 tests on 2026-12-29.** See the Checks table and the results page. |
| Runtime flag | `LinkDelegation` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 157/159 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 8 tests ran as expected. Two proposal tests didn't pass, both about selecting text: in this one-off build's browser, dragging over the text selected nothing. They passed when the last version of the patch was tested, on Chromium 82d80ef58c. 1 couldn't be fully checked, because of a precondition: edge-cases.html. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 157 of 159 proposal subtests and 8 of the patch's own web tests passed; leaks were looked for in the patch's own tests. The 2 others, both about selecting text, also fail without AddressSanitizer, and 1 of the patch's own tests has a precondition that does too. Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Makes an element with `activates` a click area whose clicks go to a link or a button, behind `LinkDelegation` (implied by HTMLAdditions). With the flag off, the click and dispatch paths check it inline and build nothing.

**Attribute and IDL**

- `activates` is a global attribute. `activatesElement` reflects it as `HTMLElement?`, like `commandForElement`: an ID gives the first HTML element with it in the area's tree, and an element that script sets is kept until the attribute changes.
- The sanitizer's default configuration is unchanged, so it removes `activates`.

**Areas and targets**

- A click area is an HTML element with `activates` that is not editable and has no built-in control at or above it in the flat tree (interactive content other than `<details>`, `<a>` with or without `href`, `<area>`, SVG `<a>`, a details' first `<summary>`).
- Finding the area walks the flat tree and stops at a built-in control, any `tabindex`, an editor and the top layer (an open popover, a modal dialog, a fullscreen element). A pseudo-element or element with its own activation behavior, such as `::scroll-button()` or a MathML link, keeps its click.
- The target is a `<button>` (submit and reset included) or an `<a href>` that has a box, is not inert or disabled, and whose `visibility` is `visible`.

**Activation**

- The area is settled when the click is dispatched; the activation behavior runs after every listener and default handler, and checks the area and target again by the page as it then is.
- `preventDefault()` stops it and `stopPropagation()` doesn't. `click()` and `dispatchEvent()` clicks delegate too.
- For the user's click, the press and the release must both find the area, and a press that selected text by moving the pointer beyond the drag threshold doesn't count. Shift+click and the clicks of a double-click delegate.
- The delegated event is a `PointerEvent` of the same type, bubbling, cancelable and composed, with the same `isTrusted`, every modifier, button, buttons, detail, coordinates, pointer ID and type. Focus doesn't move.

**Other ways to open a link**

- A middle click goes to a link (not a button) as `auxclick`, and pressing the middle button in an area for a link doesn't start autoscroll. The right button delegates nothing.
- Over an area for a link, the browser shows the link's address and the context menu has its commands.

**Popovers**

- For popover light dismiss, a node in an area for a button counts as an invoker of that button's popover, at the press and the release. The open popover that the area is in still counts too.

**Style**

- `:delegate-hover` and `:delegate-active` match the target, found again when the hover or active element changes and at each rendering update, with the style there is: style is never forced for them.
- `:delegates` matches a click area whose target is a link with an `href` or an enabled button, by the DOM alone. The areas that style has asked about are kept in a weak map, and checked again when the pointer moves and at each rendering update, if the DOM has changed since.
- The UA style sheet gives an area that matches `:delegates` `cursor: pointer`, and `auto` to the parts that don't delegate, with no specificity.

### Not implemented yet

- No UA cursor rule for a fullscreen element inside an area: `:fullscreen` can't be keyed on a tag or an attribute, and an unkeyed rule fails the universal-bucket check.
- `:delegate-hover` and `:delegate-active` follow a change to the page at the next rendering update, so they can lag one frame, or two when the change also dirties style. Releasing the press outside the frame, or removing the pressed node, also clears `:delegate-active` only at the next update.
- Loading ahead (preconnect or prefetch for the target on hover) isn't done for areas.
- With pointer capture, the release node is the one the browser reports, the captured element (REQUIREMENTS.md ambiguity 3).
- Blink keeps no FnLock, Hyper, Super or SymbolLock state, so `getModifierState()` is false for them on both the click and the delegated click.
- Blink gives every `<summary>` activation behavior. A `<summary>` that isn't its details' first one is treated as having none, as in HTML, so a click on it still delegates.
- One subtest of `edge-cases.html`, for a MathML link in an area, checks nothing, because MathML links don't work in this Chromium.
- `:delegates` takes what is editable from `contenteditable` and `designMode`, not from `-webkit-user-modify`, which it can't read while style is being resolved.
- After a change that needs no rendering update of its own, such as a new ID on the link, the cursor follows at the next update or pointer move.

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
git checkout -b incubator/link-delegation dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/link-delegation.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/events/event_dispatcher.cc`
- `third_party/blink/renderer/core/dom/node.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/link_delegation.cc`
- `third_party/blink/renderer/core/html/link_delegation.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/mouse_event_manager.cc`
- `third_party/blink/renderer/core/page/chrome_client_impl.cc`
- `third_party/blink/renderer/core/page/context_menu_controller.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/link-delegation/README.md`
- `third_party/blink/web_tests/wpt_internal/link-delegation/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/link-delegation/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/link-delegation/buttons.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/delegates.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/delegation.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/events.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/idl.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/manual/other-ways-manual.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/link-delegation/nesting.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/rendering.html`
- `third_party/blink/web_tests/wpt_internal/link-delegation/resources/delegation.js`
- `third_party/blink/web_tests/wpt_internal/link-delegation/resources/opened.html`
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
out/Default/chrome --enable-blink-features=LinkDelegation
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=LinkDelegation node tools/run-tests.mjs link-delegation
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/link-delegation/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=LinkDelegation wpt_internal/link-delegation
```

## Changes since the last patch

Adds the `:delegates` pseudo-class, uses it for the default cursor, and copies the changed tests from the proposal (147 to 159 subtests).

- An area whose ID finds nothing no longer has the pointer, and one that script connected has it.
- The delegation target is now found in two steps: the connected target, by the DOM, and then whether it is rendered, visible and not inert. The result is the same.

**Earlier**

Second version, after an independent review of 0794fa24328eb.

**Fixes**

- Popover light dismiss: an area for a button now changes only the invoker lookup, so an area in open popover P whose button is outside P keeps P open.
- Selection: the press counts as selecting text only if the pointer also moved beyond the drag threshold, so Shift+click and the second click of a double-click delegate.
- Double activation: an element with its own activation behavior in an area, such as a MathML link or `<menuitem>`, activates alone.
- Modifiers: every modifier Blink tracks is copied (AltGraph, CapsLock, Fn, NumLock, ScrollLock and Symbol too).

**Cost**

- `:delegate-hover` and `:delegate-active` no longer force a style update at each frame. While style is dirty they use the current style and ask for one more frame.
- The flag is checked inline at the click, dispatch and frame call sites, and the press-and-release scope is a `std::optional`, built only with the flag on.
- The pseudo-class name lookup moved to a gap that select-multiple doesn't use.

**Tests**

- The click with the new-tab key goes through the input of Chromium's own test runner when the tests run there. No assertion changes.
- `edge-cases.html`: one test's cleanup looked for an element that was already gone, so the last two tests didn't run.
- `edge-cases.html` adds the popover case, Shift+click, a double-click, a MathML link in an area and every modifier.

**First version** (0794fa24328eb, HTML-Additions aed699f)

- Implements the whole spec, with the press and release check, the middle button, popover light dismiss, both pseudo-classes, the UA cursor rules, and the link's address and context menu commands for an area.
- Adds `edge-cases.html` with tests for invalid values, targets with no box, script `auxclick`, elements that can't be connected, changes made by listeners during the click (attribute, target, area), `<details>` and `<body>` as areas, and the pseudo-classes after removal and `href` changes.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "link-delegation patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Link delegation](https://github.com/arronei/HTML-Additions/tree/main/link-delegation) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
