# Try Openable attribute in Chromium

This folder holds a Chromium patch that implements [Openable attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`openable-attribute.patch`](openable-attribute.patch) · <a href="openable-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=openable-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 127 of 127 tests |
| Runtime flag | `OpenableAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 127/127 proposal tests; web_tests: All 7 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 610 tests ran as expected (603 passed, 7 didn't), 5 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 603 tests ran as expected (596 passed, 7 didn't), 5 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Prototypes the `openable` attribute: any HTML element but `details`, `dialog`, `input` and `select` opens and closes in place, by its `open` attribute, the `toggle`, `open` and `close` commands, or three methods.

**API**

- `openable` and `openableGroup` reflect their attributes on `HTMLElement`; there is no `open` IDL attribute.
- `openOpenable()`, `closeOpenable()` and `toggleOpenable()` take a `source`, and `toggleOpenable()` a `force`; they throw `NotSupportedError` on an element that isn't openable and work outside a document.

**Behavior**

- One place handles changes to `open`, `openable` and `openablegroup` (not by the parser or cloning): it queues a coalesced `toggle` task with its own tracker, sets the opener, and runs the group rules.
- Commands and methods fire `beforetoggle` (cancelable only when opening), then run the popover focusing steps or return focus to the opener or a `toggle`/`open` button, without scrolling.
- Groups: same tree, same non-empty name, case-sensitive; an open element gives way on insertion, on a `moveBefore()` to another tree, and when it joins.
- `toggle` and `open` map to the existing command states under this flag too, and are valid for an openable target before any per-element check, so the patch stacks with builtin-commands.
- Links, text fragments and find-in-page open closed openable ancestors with no `beforetoggle`; with `hidden="until-found"`, `beforematch` fires first and `hidden` stays.

**Styling**

- `:open` matches an open openable element and is invalidated on both attributes.
- The spec's three UA rules are in `html.css`; `hidden="until-found"` maps to `content-visibility: hidden` only while the element is closed.

**Accessibility**

- A `toggle`, `open` or `close` button is expanded or collapsed and controls its open target; author ARIA wins.
- A closed element isn't in the tree or focusable, also with `hidden="until-found"`.

### Not implemented yet

- `visibility: hidden-until-found` isn't used: the user agent style sheet does the same with other declarations, so this patch works on its own. The differences: a page that sets `display: contents` or `table` on a closed element with `hidden="until-found"` shows its contents, a transition on padding or size runs when it opens, and `getComputedStyle()` gives another `visibility`.
- No tests of the patch's own beyond the proposal's (moveBefore between trees, accessibility, invalidation of `:open` in `:has()`).
- The per-element state (pending source, opener, toggle tracker) lives in a side table, not `ElementRareData`.
- Group lookups walk the whole tree.
- Callers of `RevealAutoExpandableAncestors()` that update layout don't look at the new `revealed_openable` result.
- `webexposed` expectations aren't updated for the new `HTMLElement` members.
- Each open change walks the element's command invokers to mark them for accessibility.
- Opening an outer ancestor while revealing can close an inner one in the same group, so the target stays hidden (the spec allows this); there's no test pinning it yet.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/openable-attribute 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/openable-attribute.patch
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
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_utilities.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/exported/web_node.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/html_element_openable.idl`
- `third_party/blink/renderer/core/html/openable_element.cc`
- `third_party/blink/renderer/core/html/openable_element.h`
- `third_party/blink/renderer/core/html/openable_options.idl`
- `third_party/blink/renderer/core/html/parser/html_document_parser_fastpath.cc`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/commands.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/focus.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/groups.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/manual/openable-manual.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/rendering.html`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/resources/openable.js`
- `third_party/blink/web_tests/wpt_internal/openable-attribute/revealing.html`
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
out/Default/chrome --enable-blink-features=OpenableAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=OpenableAttribute node tools/run-tests.mjs openable-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/openable-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=OpenableAttribute wpt_internal/openable-attribute
```

## Changes since the last patch

**Since the last version**

- New: a closed element with `hidden="until-found"` takes up no room, whatever its padding, border, and margin.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "openable-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Openable attribute](https://github.com/arronei/HTML-Additions/tree/main/openable-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
