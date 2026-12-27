# Try Select multiple in Chromium

This folder holds a Chromium patch that implements [Select multiple](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`select-multiple.patch`](select-multiple.patch) · <a href="select-multiple.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=select-multiple), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 94 of 94 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `SelectMultiple` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 94/94 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 18 tests ran as expected, 1 didn't: New failures: wpt_internal/select-multiple/reftests/overflow-count-direction.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 2302 tests ran as expected, 30 didn't: 28 of them also fail without the feature. New failures: wpt_internal/select-multiple/reftests/overflow-count-direction.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 2284 tests ran as expected, 29 didn't: 28 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Prototypes chips, a deselect command and an overflow count for a customizable `<select multiple>` drop-down, gated on `SelectMultiple` (implied by `HTMLAdditions`).

**API**
- `multipletemplate` on `<selectedcontent>`, and `multipleTemplateElement`, which reflects an `HTMLTemplateElement`: the first `<template>` with the ID, or one that script set.
- `command="deselect"` on a `<button>` in an item: no `commandfor` needed.

**Behavior**
- Each cloned option gets a copy of the template, filled in the same step as the cloning. The option's non-empty `label` or its children replace the first `<slot>`, and the `label` attribute is removed from the clone.
- A template the parser is still in isn't used. Its end tag, a new ID, insertion, removal or a new attribute value queues an update of the select's `<selectedcontent>` elements.
- The deselect command fires a cancelable `command` event at the source `<option>`. Then it deselects the option, makes it dirty, moves the focus to the next item's button, and fires `input` and `change` in a task.
- A deselect button is disabled while its option or its `<select>` is.
- Opening the picker of a `<select multiple>` focuses the first `autofocus` control, else the first enabled selected option, else the first enabled option.
- Turns on the upstream `CustomizableSelectMultiplePopup` and `SelectedcontentMultiple` features. `blink-feature()` in the UA sheet sees them too.

**Styling**
- `selectedcontent::overflow-count` defaults to `"+" counter(overflow)`. It is shown only in the select's button, after the items that fit; the items that don't fit are laid out hidden and aren't hit.
- `counter(overflow)` is the number of hidden items. `content: normal` computes to `none`.
- The items in the button render their real markup, in a row. The list in the picker wraps.

**Tests**
- The proposal's 95 subtests and reftests are in `wpt_internal/select-multiple/`, plus `edge-cases.html` (template content changes, moving the `<selectedcontent>`, a set template leaving the tree, other keywords, losing `multiple`, parsing).

### Not implemented yet

- `::overflow-count` is an element in the `<selectedcontent>`'s user agent shadow tree, not a real tree-abiding pseudo-element. `content: normal` serializes as `none` only while it has a box; with `display: none` it serializes as `normal`.
- Only strings and counters render in its `content`: images and quotes don't.
- The count is measured with the text of the previous count. The relayout after counters update corrects it, and a scheduled frame catches a further change.
- The count works only in a row flex container (the default), not in a column, and not inside block fragmentation.
- Hidden items may still add to the scrollable overflow of the `<selectedcontent>`.
- Inserting or removing a template that script set through `multipleTemplateElement` doesn't queue an update (a template named by ID does).
- An option disabled by its `<optgroup>` doesn't update the `:disabled` match of its deselect buttons until the next style change.
- Accessibility isn't covered yet: the list isn't exposed as a list, and a deselect button gets no description from its option.
- There is no virtual test suite. Like the other patches, the gates pass `--enable-blink-features=SelectMultiple`.
- `SelectedcontentMultiple` lost its `depends_on` (`CustomizableSelectMultiplePopup`, `SelectedcontentSpec3`), because a feature can't have both `implied_by` and `depends_on`. `--enable-blink-features=SelectedcontentMultiple` alone now turns it on without them. This patch's own code checks `SelectedcontentSpec3`, but upstream's code doesn't.
- A template's end tag notifies every ID observer with that ID, not only `<selectedcontent>` ones. Filtering would take a change to `IdTargetObserverRegistry`.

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
git checkout -b incubator/select-multiple dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/select-multiple.patch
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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/parser/css_supports_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_button_element.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.h`
- `third_party/blink/renderer/core/html/forms/html_option_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/forms/html_selected_content_element.cc`
- `third_party/blink/renderer/core/html/forms/html_selected_content_element.h`
- `third_party/blink/renderer/core/html/forms/html_selected_content_element.idl`
- `third_party/blink/renderer/core/html/forms/select_multiple.cc`
- `third_party/blink/renderer/core/html/forms/select_multiple.h`
- `third_party/blink/renderer/core/html/forms/select_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_template_element.cc`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/flex/flex_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/inline/inline_node.cc`
- `third_party/blink/renderer/core/layout/layout_counter.cc`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/select-multiple/README.md`
- `third_party/blink/web_tests/wpt_internal/select-multiple/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/select-multiple/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/select-multiple/deselect.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/disabled.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/forms.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/idl.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/manual/appearance-manual.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/select-multiple/overflow.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/parsing.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/picker.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-content.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-direction-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-direction.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-dynamic.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-items-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-items.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-lines-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-lines.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-margins-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-margins.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-none-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-none.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-where-ref.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count-where.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow-count.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/reftests/overflow.css`
- `third_party/blink/web_tests/wpt_internal/select-multiple/rendering.html`
- `third_party/blink/web_tests/wpt_internal/select-multiple/resources/select.css`
- `third_party/blink/web_tests/wpt_internal/select-multiple/resources/select.js`
- `third_party/blink/web_tests/wpt_internal/select-multiple/template.html`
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
out/Default/chrome --enable-blink-features=SelectMultiple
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SelectMultiple node tools/run-tests.mjs select-multiple
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/select-multiple/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SelectMultiple wpt_internal/select-multiple
```

## Changes since the last patch

Fixes a crash in debug builds in the patch's own `overflow-count-direction.html`.

**What changed**

- Chromium caches the shapes of short texts.
  - In vertical text with mixed orientation, a text split over two items, such as the "+" and the number of an overflow count, was shaped differently from the same text in one piece, and debug builds stop on that.
  - Such a text isn't taken from the cache any more (`core/layout/inline/inline_node.cc`).
  - This is a bug in Chromium that the patch's content brings out.

**Before that**

Fixes from the independent review of the first patch.

**What changed**
- The patch's own entry points (the queued template update and the multiple template) also need `SelectedcontentSpec3`, which `SelectMultiple` can't depend on.
- The overflow fit is linear: one pass records the line state after each item, and the count is tried after each prefix. Hidden items are kept in a hash set.
- The hit-test skip applies only to hidden children of a `<selectedcontent>`, so line-clamp and other hidden blocks are unchanged.
- A changed overflow count schedules a frame, so a count that changes again in the relayout after counters update doesn't stay stale.
- The disabled check of a `<button>` walks to its item before it compares the `command` keyword.
- The deselect path already updates the select's text: `SetSelected()` reaches `DidSelectOption()`, which calls `UpdateTextStyleAndContent()`.

**Tests**
- Unchanged.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "select-multiple patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Select multiple](https://github.com/arronei/HTML-Additions/tree/main/select-multiple) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
