# Try The `scrollsync` attribute in Chromium

This folder holds a Chromium patch that implements [The `scrollsync` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`scrollsync-attribute.patch`](scrollsync-attribute.patch) · <a href="scrollsync-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=scrollsync-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-18: it applied, built, and passed 42 of 42 tests |
| Runtime flag | `ScrollsyncAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 42/42 proposal tests; web_tests: All 6 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input beyond ASCII case-insensitive keyword compares on attribute values. No IPC, nothing cross-origin: a group is limited to one tree in one document. Targets are collected into a HeapVector<Member<Element>> before any scroll, so DOM changes can't invalidate the walk, and each target's PaintLayerScrollableArea is re-fetched and null-checked just before use. Scrolling a target enqueues scroll events but runs no script synchronously. A static guard flag (base::AutoReset) prevents recursion. Float math only (clamped), no integer overflow. The hook skips disposed scrollable areas and scrolls during layout. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the scrollsync, scrollsyncmode and scrollsyncaxis global attributes, reflected by HTMLElement.scrollSync, scrollSyncMode and scrollSyncAxis (the last two limited to known values, defaulting to offset and both). When a scroll container, or the viewport for <html>, changes its scroll offset for any reason that reaches PaintLayerScrollableArea::UpdateScrollOffset (script, user, smooth-scroll steps, fragment navigation, focus, anchoring), the other HTML elements in the same tree with the same scrollsync value are scrolled synchronously, before the call returns, with an instant, unsnapped programmatic scroll. Only the logical axes that moved are copied, matched by name (block/inline) across writing modes and measured from the start edge (so RTL and vertical-rl panes line up), in CSS pixels; an axis is copied only if both elements sync it, and proportional mapping is used only if both are proportional. A guard flag stops the group from scrolling itself back. Everything is gated on the ScrollsyncAttribute runtime feature.

### Not implemented yet

- Same-frame guarantee for compositor-thread scrolls: a user or composited smooth scroll on the compositor reaches the main thread a frame later, so targets can lag a frame during a fling. Moving the whole group on the compositor thread is not implemented.
- Scroll offset changes that happen during layout (clamping when content shrinks) don't move the group; the next scroll does.
- Groups are found by walking the source's tree on each scroll (O(elements in the tree)); there is no group index.
- Elements whose scroll container is an inner box (for example an <input>'s inner editor) aren't synced; <textarea> is expected to work but isn't tested.
- webexposed/global-interface-listing expectations are not updated for the three new HTMLElement attributes.
- Not verified by building: the generated keywords (keywords::kOffset, kProportional, kBoth, kBlock, kInline) and html_names were checked by running make_names.py and make_qualified_names.py; the rest was checked by reading headers.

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
git checkout -b incubator/scrollsync-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/scrollsync-attribute.patch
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
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/html_scroll_sync_group.cc`
- `third_party/blink/renderer/core/html/html_scroll_sync_group.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/paint/paint_layer_scrollable_area.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/axis.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/mode.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/sync.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/viewport.html`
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
out/Default/chrome --enable-blink-features=ScrollsyncAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ScrollsyncAttribute node tools/run-tests.mjs scrollsync-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ScrollsyncAttribute wpt_internal/scrollsync-attribute
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "scrollsync-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
