# Try Filterable select in Chromium

This folder holds a Chromium patch that implements [Filterable select](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`filterable-select.patch`](filterable-select.patch) · <a href="filterable-select.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=filterable-select), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | **Latest run 2026-12-30 on Chromium 37b5b9c89f:** didn't pass works, regressions; see the results page. Last verified 2026-12-26. |
| Runtime flag | `SelectFilterElement` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 112/117 proposal tests; web_tests: All 9 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 1590 tests ran as expected, 34 didn't: 32 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 1581 tests ran as expected, 34 didn't: 31 of them also fail without the feature. Unsteady: external/wpt/html/semantics/forms/the-input-element/input-type-checkbox-switch-drag.optional.window.html. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `<selectfilter>` element (`HTMLSelectFilterElement`), a text field in a customizable select's picker that leaves out the options that don't match, behind the `SelectFilterElement` runtime feature (implied by the Enable HTML Additions switch).

**Depends on**

- **This patch depends on the clearable-attribute patch: it applies only on top of it.** The filter's `clearable` attribute is forwarded to its inner text field, which gets that patch's clear button (`::clear-icon`, `deleteContent`), and the select's `DefaultEventHandler` hook sits next to that patch's.

**Element and API**

- `HTMLSelectFilterElement` reflects `placeholder`, `matchType` (limited to `contains` and `starts-with`), `minLength` (limited to non-negative numbers) and `clearable`, and has `value`, `labels`, `select()`, `selectionStart`, `selectionEnd`, `selectionDirection`, `setRangeText()` and `setSelectionRange()`.
- The text field is an `<input type=text autocomplete=off>` in the element's UA shadow tree, which delegates the focus to it, so `document.activeElement` is the filter. Its light children aren't rendered. It is labelable, a tab stop, `:read-write` unless the select is disabled, `:placeholder-shown`, never `:enabled`/`:disabled`, and not a listed element. The parser doesn't change.
- `inputmode`, `enterkeyhint`, `autocapitalize`, `autocorrect` and `spellcheck` are forwarded to the text field.

**Filtering**

- The select's filter is the first `selectfilter` whose nearest select it is, with no `option`, `optgroup`, `selectedcontent` or `button` between; any other isn't rendered and does nothing.
- In use: a drop-down with base appearance on the select and on `::picker(select)` (also while closed), or a rendered list box with base appearance. Checked after each rendering update: starting runs "update the filter"; stopping empties the value and updates it, firing `beforefilter` with "" if there was a query.
- "Update the filter" runs from `value`, `setRangeText()`, after each `input` (not while composing; again at `compositionend`), and on `matchtype`/`minlength` changes. It fires a cancelable, non-bubbling `BeforeFilterEvent` with the query, then applies the filter unless canceled or empty; a run that a listener restarted stops.
- Matching: the `label` attribute if not empty, else the text without image alt, ASCII whitespace stripped and collapsed; NFD, full default case folding, NFC (ICU). `minlength` counts UTF-16 code units of the collapsed text.
- `:filtered` matches left-out options and groups whose options all are; options that are added or relabeled are compared too.

**Highlighted option and keys**

- `:active-option` is the highlighted option, only while the filter has the focus; it is reset on focus and blur, after each update, when it stops being available, and when there was none and an unfiltered available option appears. It is scrolled into view.
- In the filter: Up/Down move among available options without wrapping (first one if none), Enter chooses as a click does and never submits, Esc closes a drop-down; not with a modifier, while composing, or when `keydown` is canceled.
- Text typed on the closed select or on an option opens the picker, focuses the filter and is inserted as a user edit; Space keeps its meaning; a filter that a style sheet hides leaves type-ahead as it was.
- Opening the picker focuses the filter unless a focusable element in the picker has `autofocus`; closing empties it as the last step.

**Events**

- `beforeinput`, `input` and `select` of the text field are stopped there and fired again at the filter: trusted, not bubbling, not composed. No `change` fires at the filter, and none of these reach the select.

**Styling**

- The select's shadow tree gets a top slot (what is before and around the filter) and a `::select-listbox` box (with `overflow: auto`) holding `::no-matches` and the rest, so the options scroll and the filter doesn't.
- `::no-matches` is shown while there is a query and no option is rendered; its text is its `content`, drawn by a `::before` with `content: inherit`; `content: none` takes its box away.
- The spec's UA rules are in `html.css`.

**Accessibility**

- The filter is a `searchbox`, named by its label, `aria-label` or placeholder, else "Filter"; the picker of a select with a filter is in dialog mode.

### Not implemented yet

- Depends on the clearable-attribute patch and applies only on top of it (`depends_on`). The clear button also needs `ClearableAttribute` on (both are implied by Enable HTML Additions, but `--enable-blink-features=SelectFilterElement` alone gives no clear button).
- The runtime feature is `SelectFilterElement`, not `FilterableSelect`: Chromium already has a `FilterableSelect` flag for its own nested-`<input>` prototype, and `add-switch.py` skips a name that exists. Nothing here depends on that flag; the UA rules, `optgroup:filtered` and the shadow-tree changes apply only to a select whose shadow tree was built for a `selectfilter` (`:-internal-select-has-selectfilter`), so Chromium's FilterableSelect and CustomizableCombobox prototypes are unchanged with all experimental features on.
- The focused element is the inner `<input>`; `document.activeElement` and `:focus-within` point at the filter by retargeting.
- The rendering-update checks run from `PageAnimator` right before the animation frame callbacks, from one process-wide set of connected filters (scanned per document). They force a style and layout-tree update each frame while a document has a filter.
- When the picker closes during node insertion or removal (popover teardown), emptying the filter and updating it run in a posted task.
- Authors can't style the filter's clear button with `selectfilter[clearable]::clear-icon`: the button is in the inner input's shadow tree, one level further in, and gets the input's default cross.
- `::no-matches` defaults to `content: "No matches"` in English (not localized, and it computes to the string rather than `normal`); the AX default name "Filter" is English too.
- Accessibility is minimal: the `selectfilter` element is a `searchbox`, and so is its inner `<input>`, which has the focus and takes the same name (labels, ARIA, placeholder or "Filter"), so a screen reader that walks the page can meet one search field inside another.
  - Assistive technology can set the text of the inner field, not of the element.
  - There is no `aria-activedescendant`/controls relation, no announcement of how many options are left or of `::no-matches`.
- The select's filter is recomputed only when a `selectfilter` is inserted or removed: wrapping an existing one in an `option`, `optgroup`, `button` or `selectedcontent` (or unwrapping it) doesn't rebuild the shadow tree.
- The `::select-listbox` box exists whenever the select has a filter, also without base appearance (the spec has none then); a classic list box gets the same restructured shadow tree, as Chromium's prototype does.
- Text changes deep inside an option (not direct children, not `label`) may not re-run matching until the next update of the filter.
- Opening the picker first runs the picker's own focusing steps (an option, or the first focusable element in dialog mode), then moves the focus to the filter, so that element gets focus and blur events.
- Input-method text typed on the closed select isn't redirected.
- `:read-write` and the inner field's disabled state follow the select's disabled state only at the next check, with no style invalidation.
- PageUp/PageDown/Home/End aren't handled. Sideways writing modes map the arrows as vertical-rl/vertical-lr do.
- When an option is removed from a select with a filter, every `optgroup` of the select gets its `:filtered` state invalidated.
- A list box's `size` rows include the filter (the spec's open issue).
- No tests of the patch's own beyond the proposal's copies in `wpt_internal/filterable-select`.
- A drop-down `<select multiple size="1">` needs Chromium's own experimental feature `CustomizableSelectMultiplePopup`, which this patch doesn't turn on (the select-multiple patch does). Without it that select is a list box. The tests run with it, and with `ClearableAttribute`, on (`driver_flags`).
- **Performance:** the rendering-update check updates style and layout for each in-use filter every frame; removing an option rechecks every optgroup.
- **Accessibility:** if the filter itself has no accessibility object, the field gets no name.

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
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/filterable-select 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/filterable-select.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/events/before_filter_event.cc`
- `third_party/blink/renderer/core/events/before_filter_event.h`
- `third_party/blink/renderer/core/events/before_filter_event.idl`
- `third_party/blink/renderer/core/events/before_filter_event_init.idl`
- `third_party/blink/renderer/core/events/build.gni`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_option_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_element.h`
- `third_party/blink/renderer/core/html/forms/html_select_filter_element.cc`
- `third_party/blink/renderer/core/html/forms/html_select_filter_element.h`
- `third_party/blink/renderer/core/html/forms/html_select_filter_element.idl`
- `third_party/blink/renderer/core/html/forms/select_type.cc`
- `third_party/blink/renderer/core/html/forms/text_field_input_type.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/page/page_animator.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/filterable-select/README.md`
- `third_party/blink/web_tests/wpt_internal/filterable-select/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/filterable-select/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/filterable-select/classic.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/element.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/events.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/filtering.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/filterable-select/message-and-clear.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/multiple.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/rendering.html`
- `third_party/blink/web_tests/wpt_internal/filterable-select/resources/filter.js`
- `third_party/blink/web_tests/wpt_internal/filterable-select/resources/select.css`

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
out/Default/chrome --enable-blink-features=SelectFilterElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SelectFilterElement node tools/run-tests.mjs filterable-select
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/filterable-select/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SelectFilterElement wpt_internal/filterable-select
```

## Changes since the last patch

The `selectfilter` element itself is now exposed as a search field, as the spec asks. Before, only its inner text field was, and the element was a generic container. It's marked as a text field with content, so its inner field, which has the focus, stays in the accessibility tree.

First patch.

**What changed**

- New `HTMLSelectFilterElement` and `BeforeFilterEvent`, select and option hooks, `::no-matches`, and the UA rules.

**Tests**

- Copied the proposal's tests byte for byte into `wpt_internal/filterable-select` (109 subtests in 9 files, plus the manual page, README and REQUIREMENTS).

Second round: the spec settled the first round's gaps (HTML-Additions dcd359a), and the reviewer found problems in a6d4d76.

**What changed**

- `matchtype` and `minlength` update the filter at once, in the attribute change, and step 3 compares with a query state recorded with the query, which the applied filter uses.
- The in-use and highlight checks run once per rendering update, from `PageAnimator` right before the animation frame callbacks, not in a posted task.
- Typing on the closed select checks whether the page hides the filter before opening the picker: inert, `visibility`, or `display: none` from the filter up to the select.
- The arrow keys follow the select's writing mode; only a key may scroll the page to the highlighted option (`scrollIntoView` with `container: "nearest"` otherwise).
- Reviewer fixes: UA rules and `optgroup:filtered` keyed on a new `:-internal-select-has-selectfilter`; the nearest `optgroup` is invalidated, also on insert and remove; `active_option_` is cleared on remove; the picker-close emptying is posted during teardown; `ManuallyAssignSlots` waits out a rebuild instead of `CHECK`ing; `::no-matches` is element-backed; `SelectFilter()` is cached; the inner field is the exposed `searchbox`.

**Tests**

- Refreshed `wpt_internal/filterable-select` from dcd359a byte for byte (8 new subtests in filtering.html and keyboard.html).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "filterable-select patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Filterable select](https://github.com/arronei/HTML-Additions/tree/main/filterable-select) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
