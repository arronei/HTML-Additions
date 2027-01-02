# Try The `scrollsync` attribute in Chromium

This folder holds a Chromium patch that implements [The `scrollsync` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`scrollsync-attribute.patch`](scrollsync-attribute.patch) · <a href="scrollsync-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=scrollsync-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 149 of 149 tests |
| Runtime flag | `ScrollsyncAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 149/149 proposal tests; web_tests: All 16 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: All 472 tests ran as expected (470 passed, 2 didn't). | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 456 tests ran as expected (454 passed, 2 didn't). | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.layout 0% overall (slowest story latin_ebook_resize_html_1 4.4%); blink_perf.dom -0.2% overall (slowest story deep_tree_clonenode_html_1 0.6%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `scrollsync`, `scrollsyncmode` and `scrollsyncaxis` global attributes, which make panes scroll together, gated on the `ScrollsyncAttribute` runtime feature.

**API**

- `HTMLElement.scrollSync`, `scrollSyncMode` and `scrollSyncAxis` reflect them. The last two are limited to known values, defaulting to `offset` and `both`.

**Wrappers and panes**

- An HTML element with a non-empty `scrollsync` is a scroll sync wrapper.
- An element's wrapper is its nearest inclusive ancestor in the same tree whose `scrollsync` equals its own `name` attribute. The wrapper's group is those elements in tree order, and a nested wrapper with the same value owns its subtree.
- A pane's synced box is the viewport for the document element, the content document's viewport for an iframe whose content document is same origin, or its own scroll container.

**Scrolling a group**

- A group is synchronized when a scroll container or viewport changes its scroll offset for any reason that reaches `PaintLayerScrollableArea::UpdateScrollOffset`: script, user, smooth-scroll steps, fragment navigation, focus or anchoring.
- The group is that of the element whose synced box it is: the document element for a viewport, plus the frame's iframe for a same-origin framed page.
- Before the scroll event is queued, the wrapper's last scrolled pane is recorded, and every other pane is moved in tree order.
- That is an instant, unsnapped programmatic scroll on the moved logical axes that the wrapper syncs, by offset or proportion as the wrapper says. Axes are matched by name across writing modes and measured from the start edge in CSS pixels.
- A per-document synchronizing flag stops a group from scrolling itself back, while a framed page's own group in its document still moves.

**Joining a group**

- A per-document state, created when an element first gets a `scrollsync` attribute, also runs a step in update the rendering before the scroll steps, after style and layout.
- It first synchronizes groups for scrolls that happened during layout (clamping).
- It then lines up each pane that joined a group or got a synced box since the last rendering update, including an iframe pane whose page changed.
- Such a pane lines up with the wrapper's last scrolled pane if that is settled, or else the first settled pane in tree order.
- Panes that join together don't line up with each other, and lining up doesn't change the last scrolled pane.

### Not implemented yet

- Same-frame guarantee for compositor-thread scrolls: a user or composited smooth scroll on the compositor reaches the main thread a frame later, so panes can lag a frame during a fling. Moving the whole group on the compositor thread is not implemented.
- Scroll offset changes during layout (clamping when content shrinks) move the group from the next rendering update's step, a frame late, and only when the scrolled box's document has a wrapper (a clamp of a framed page's viewport doesn't reach a group in the parent document).
- Joining is found by sampling once per rendering update: a pane that loses its box and gets it back, or leaves and rejoins, within one frame isn't seen as joining. A name or scrollsync change alone doesn't schedule a frame, so the line-up waits for the next frame that something else causes. Joining runs only for documents whose rendering isn't throttled or paused.
- The joining step forces style and layout for documents with a wrapper before the scroll steps, which can mean a second layout in frames where animation frame callbacks change layout.
- The pane lists used by the joining step are cached per document and rebuilt when the DOM tree version or a scrollsync/name attribute changes; a scroll walks the wrapper's subtree to find its panes (no group index).
- Elements whose scroll container is an inner box (for example an `<input>`'s inner editor) aren't panes; `<textarea>` is expected to work.
- A wrapper adopted into another document isn't registered there until its scrollsync attribute changes.
- webexposed/global-interface-listing expectations are not updated for the three new HTMLElement attributes.
- Not verified by building: checked by reading headers only.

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
git checkout -b incubator/scrollsync-attribute 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/scrollsync-attribute.patch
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
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/html_scroll_sync_group.cc`
- `third_party/blink/renderer/core/html/html_scroll_sync_group.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/page/page_animator.cc`
- `third_party/blink/renderer/core/paint/paint_layer_scrollable_area.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/axis.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/example-minimap.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/examples.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/groups.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/iframe.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/joining.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/manual/user-scrolling-manual.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/mode.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/resources/tall.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/sync.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/triggers.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/viewport-body.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/viewport-joining.html`
- `third_party/blink/web_tests/wpt_internal/scrollsync-attribute/viewport-writing-mode.html`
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

**The offset that script reads**

- A pane now follows the source pane's rounded scroll offset, the one that `scrollTop` and `scrollLeft` give, as the spec says since 2370b9c. Before, a source at a half pixel moved a proportional pane by up to a pixel or two less than script would work out.

Rewritten for the proposal's current spec and tests.

**What changed**

- Rewritten for the proposal's current spec and tests (4c7ad14): groups are now a wrapper (scrollsync) and its panes (name), with mode and axis read from the wrapper, replacing the per-element model and its pairwise mixed-settings rule.
- Added same-origin iframe panes (the framed page's viewport), the per-document synchronizing flag (a global flag would have stopped a framed page's own group), the wrapper's last scrolled pane, and the joining step in update the rendering before the scroll steps, which lines up panes that join or get a synced box.
- The group now moves before the source's scroll event is queued, so followers fire their scroll events first, in tree order.
- Scrolls during layout (clamping) are no longer dropped: they synchronize from the next rendering update.

**Tests**

- Resynced the proposal's tests (new: accessibility, example-minimap, examples, groups, idl, iframe, joining, triggers, the viewport-* files, `resources/tall.html`, manual/) and rewrote `edge-cases.html` for the wrapper model (invalid settings on the wrapper, nested wrappers with the same value, removing and renaming wrappers and panes, a wrapper changing value before the rendering update, proportional panes that can't scroll, and a pane that loses and regains its box).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "scrollsync-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `scrollsync` attribute](https://github.com/arronei/HTML-Additions/tree/main/scrollsync-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
