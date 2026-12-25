# Try The `note` element in Chromium

This folder holds a Chromium patch that implements [The `note` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`note-element.patch`](note-element.patch) · <a href="note-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=note-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `NoteElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 143/147 proposal tests; web_tests: 6 tests ran as expected, 7 didn't: New failures: wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/keyboard.html, wpt_internal/note-element/interface.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/focus.html, wpt_internal/note-element/calls.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 470 tests ran as expected, 9 didn't: 2 of them also fail without the feature. New failures: wpt_internal/note-element/calls.html, wpt_internal/note-element/edge-cases.html, wpt_internal/note-element/keyboard.html, wpt_internal/note-element/focus.html, wpt_internal/note-element/rendering.html, wpt_internal/note-element/dynamic.html, wpt_internal/note-element/interface.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 464 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `note` and `notes` elements (`HTMLElement` to script) and the `float: footnote` value, which move a note to a notes area. This is level 1 only.

**Where a footnote goes**

- `footnote` parses only with the feature on. A note whose computed `float` is `footnote` is a footnote.
- Its box is moved, without changing the DOM, into its notes area. That is the box of the first `notes` element of its footnote scope, or else an anonymous block kept as the last child of the scope's box.
- The scope is the nearest article, aside, nav, section or body; otherwise the last one before it.
- This follows Blink's overscroll-area reparenting: the note attaches its box to the area through a redirected attach context, and `IsLayoutObjectReparented` covers it.

**Call and marker**

- The note generates `::footnote-call` (a layout sibling where the note is written, like `::scroll-marker-group`) and `::footnote-marker` (a child, after `::marker`).
- Their `content: normal` is the note mark: the note's number in its scope, in its `list-style-type` counter style, string or `symbols()`.
- Each resets the `footnote` counter to that number.

**Focus and activation**

- Both are focusable (tabindex 0) in box-tree order, so the call follows the text, and the marker and content come in the notes area.
- A trusted click or Enter on one focuses the other. `:focus-visible` applies after them.

**Copying**

- Copying a selection puts each footnote's mark where its call is, and the footnote's text after the selection.

**Accessibility**

- The footnote is `doc-footnote`, named "Footnote `<mark>`".
- The call is `doc-noteref`, named "Footnote `<mark>`", and the marker is `link`, named "Back to reference `<mark>`".
- `aria-label` and `aria-labelledby` override the names.
- A note in place has no role.

### Not implemented yet

- level2_excluded: the spec's level 2 isn't patched (level 2 specs get no patches yet). `float: sidenote` and `float: popover` don't parse, so the note stays a footnote, as the spec says for a level 1 user agent. There is no sidenote layout, popover presentation or paged-media footnote area. The current tests have no level 2 subtests, so none are skipped.
- Not built: this update adds two public pseudo-element ids (`kPseudoIdFootnoteCall` and `kPseudoIdFootnoteMarker`, after `kPseudoIdOverscrollAreaParent`) and two selector types, plus new files `html_note_element.{h,cc}` and `html_notes_element.{h,cc}`.
  - It also changes focus traversal (`focus_controller.cc`), clipboard text (`frame_selection.cc`) and box-tree sibling logic (`layout_tree_builder_traversal.cc`).
  - None of it was checked by a compiler.
- The footnote boxes are moved only when the scope's box (or the notes element's box) is a block flow. In a flex, grid, inline or multicol scope the footnote is shown where it's written.
- A `notes` element that is `display: none` shows none of its footnotes.
- If content is added to a `notes` element after its footnotes are attached, it can end up after them.
- Numbering and scope lookups are O(n) per note, so O(n²) per scope.
- The `footnote` counter reset on the call can leak to the call's following siblings.
- Notes in shadow trees aren't restyled when `@counter-style` rules change.
- Focus order:
  - footnotes anchored in another tree scope (a shadow-root scope with no notes element) keep tree order;
  - the first and last element of a focus scope aren't adjusted for moved footnotes;
  - the carousel focus paths are unchanged.
- Copying:
  - the plain text uses the note mark, not the author's `content` on the call or marker;
  - all footnote texts are added after the selection;
  - a note nested in a footnote is copied inline;
  - the HTML clipboard and the selection highlight aren't adjusted.
- Accessibility:
  - the footnote's node stays under its paragraph in the AX tree, not under its notes area;
  - "Footnote" and "Back to reference" aren't localized.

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
git checkout -b incubator/note-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/note-element.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/css/css_identifier_value_mappings.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/layout_tree_builder_traversal.cc`
- `third_party/blink/renderer/core/dom/node.h`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element_data.h`
- `third_party/blink/renderer/core/editing/frame_selection.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_note_element.cc`
- `third_party/blink/renderer/core/html/html_note_element.h`
- `third_party/blink/renderer/core/html/html_notes_element.cc`
- `third_party/blink/renderer/core/html/html_notes_element.h`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/mouse_event_manager.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_block_flow.cc`
- `third_party/blink/renderer/core/layout/layout_inline.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/layout_object.h`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/style/display_style.h`
- `third_party/blink/renderer/modules/accessibility/ax_enums.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/note-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/note-element/calls.html`
- `third_party/blink/web_tests/wpt_internal/note-element/copying.https.html`
- `third_party/blink/web_tests/wpt_internal/note-element/dom.html`
- `third_party/blink/web_tests/wpt_internal/note-element/dynamic.html`
- `third_party/blink/web_tests/wpt_internal/note-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/note-element/focus.html`
- `third_party/blink/web_tests/wpt_internal/note-element/interface.html`
- `third_party/blink/web_tests/wpt_internal/note-element/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/copying-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/focus-ring-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/manual.css`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/note-element/manual/print-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-element/nested.html`
- `third_party/blink/web_tests/wpt_internal/note-element/numbering.html`
- `third_party/blink/web_tests/wpt_internal/note-element/parsing.html`
- `third_party/blink/web_tests/wpt_internal/note-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/note-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/note-element/resources/helpers.js`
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

Brought up to the reviewed tests (27 to 181 subtests).

**What changed**

- Footnotes are now moved into their notes area: a notes element's box, or an anonymous `LayoutNotesArea` at the end of the scope's box.
- Before, they were rendered in place.
- This adds `::footnote-call` and `::footnote-marker`, with the note mark as `content: normal` and the `footnote` counter, and makes them focusable in box-tree order with click/Enter activation and `:focus-visible`.
- Copied text now includes call and marker text.
- The call gets the `doc-noteref` role and the marker the `link` role, with the names from `REQUIREMENTS.md`.
- `note` and `notes` now have their own C++ classes, `HTMLNoteElement` and `HTMLNotesElement`, still `HTMLElement` to script.
- The old patch's `CORE_EXPORT` on `ListStyleTypeData` was removed, because modules/ no longer uses it.

**Tests**

- The `wpt_internal` copies were resynced, adding calls, `copying.https`, dom, focus, interface, nested, numbering, manual/ and `resources/helpers.js`.
- `edge-cases.html` gained tests for:
  - Pseudo-element parsing.
  - The pseudo-elements on other elements.
  - Adding and removing a notes element.
  - Rebuilding a notes element's box.
  - A flex scope.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "note-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `note` element](https://github.com/arronei/HTML-Additions/tree/main/note-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
