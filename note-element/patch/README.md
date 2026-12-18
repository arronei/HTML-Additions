# Try The `note` element in Chromium

This folder holds a Chromium patch that implements [The `note` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`note-element.patch`](note-element.patch) · <a href="note-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=note-element), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `NoteElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 15/27 proposal tests; web_tests: 2 tests ran as expected, 4 didn't: New failures: wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/keyboard.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input in C++ beyond three fixed CSS keywords handled by the generated keyword parser, and two tag names added to the generated tag tables. The style adjuster only reads and writes existing ComputedStyle fields (float, display, width, margins) with float arithmetic on lengths already computed. The accessibility code walks the DOM tree of the note's footnote scope with ElementTraversal (stack-local raw pointers, no stored pointers, no script during the walk) and generates a counter representation with the existing CounterStyle code. No new IPC, no cross-origin behavior, no script runs during style or layout. Numbering a note is O(n) in the size of its scope, so computing names for many notes is O(n^2): a performance, not a memory-safety, concern. | [Details](RESULTS.md#security-review) |

## What the patch implements

Level 1 only. Adds the `note` and `notes` elements (both `HTMLElement`, parsed as ordinary elements) and the `float` value `footnote`, which only parses with the feature on. A user agent rule gives `note` `float: footnote` and `list-style-type: decimal`, and `notes` `display: block`. `float: footnote` doesn't make a float box. A note with `float: footnote` is exposed with the `doc-footnote` role and named "Footnote" followed by its note mark: its number among the notes of its footnote scope (the nearest article, aside, nav, section or body), in its `list-style-type` counter style, string or `symbols()`; `aria-label` and `aria-labelledby` override it. A note in place has no role.

### Not implemented yet

- level2_excluded: the spec's level 2 isn't patched (Arron's rule: no patches for level 2). `float: sidenote` and `float: popover` don't parse, so a declaration using them is dropped and the note stays a footnote, as the spec says for a level 1 user agent. No sidenote layout, no popover presentation, no paged-media footnote area. The level 2 subtests are removed from the wpt_internal copy (see Changes to tests).
- Footnotes aren't moved: a `float: footnote` note is rendered in place instead of in its notes area (the first `notes` element of its footnote scope, or an anonymous box at the end of the scope), so `notes` stays empty.
- No `::footnote-call` or `::footnote-marker` pseudo-elements: no call or marker is rendered, nothing is in the tab order, and Enter can't move between call and note (keyboard.html fails).
- `content: normal` for the call and marker and the `footnote` counter aren't implemented.
- The accessible name's "Footnote" isn't localized. The call and marker roles (`doc-noteref`, `link`) and moving a footnote's accessibility node to its notes area aren't implemented.
- The wpt_internal copies of `rendering.html` and `dynamic.html` predate the proposal's current tests (which add notes-element placement and multiple-notes numbering tests); they weren't resynced in the level 2 removal.
- Not verified by a build after the level 2 removal: `EFloat` grows from 5 to 6 values (`footnote`); `IsFloating()` treats `footnote` as not floating.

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
git checkout -b incubator/note-element 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/note-element.patch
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
- `third_party/blink/renderer/core/css/css_identifier_value_mappings.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/list_style_type_data.h`
- `third_party/blink/renderer/modules/accessibility/ax_enums.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/note-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/note-element/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/note-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/note-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/note-element/parsing.html`
- `third_party/blink/web_tests/wpt_internal/note-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/note-element/resources/fixture.js`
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
out/Default/chrome --enable-blink-features=NoteElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=NoteElement node tools/run-tests.mjs note-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/note-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=NoteElement wpt_internal/note-element
```

## Changes since the last patch

Removed level 2 (Arron's rule: no patches for level 2): the `sidenote` and `popover` float keywords, their `EFloat` mappings, the sidenote inline-end mapping in `Floating()`, the style adjuster's sidenote width and margin and popover hiding (`AdjustStyleForNote()` and its style-cache exclusion are gone, since `footnote` needed nothing there), and the level 2 subtests in the wpt_internal copy. A note's role now follows a change of its float between footnote and none (LayoutObject::StyleDidChange tells the AX cache, which rechecks the role).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "note-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
