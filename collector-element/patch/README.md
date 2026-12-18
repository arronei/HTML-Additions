# Try The `<collector>` element in Chromium

This folder holds a Chromium patch that implements [The `<collector>` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`collector-element.patch`](collector-element.patch) · <a href="collector-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=collector-element), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `CollectorElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 29/52 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/collector-element/edge-cases.html, wpt_internal/collector-element/pseudo-classes.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: The pattern attribute is parsed with bounds-checked indexes into a WTF String (no raw buffers), and placeholders only select controls by exact name; nothing is evaluated or fetched. Collected controls are only looked up in the collector's own tree and form, never across shadow roots or documents. The collector holds no new pointers (lists are recomputed on the stack as HeapVectors), so no dangling references. The new invalidation hooks run during DOM insertion/removal but only update cached will-validate/validity state and pseudo-class invalidation, as fieldsets already do; focus (with a layout update) only moves from reportValidity, interactive validation and label activation, where focusing is already allowed. No IPC and no cross-origin access. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `<collector>` element and its `HTMLCollectorElement` interface behind the CollectorElement runtime feature (implied by the Enable HTML Additions switch). The collector is a listed, labelable, submittable form control (modelled on `<output>` and `<rangegroup>`) with reflecting `disabled`, `name`, `formatter` and `required` attributes, `form`, `type` ("collector"), `value`, `labels` and the constraint validation API. Its collected controls are the collectable inputs (value mode "value") and single selects whose nearest collector ancestor it is and that share its form owner, filtered by the placeholders of its `formatter`, which is parsed leniently as the spec defines (doubled braces escape, unmatched braces are literal). Its value fills the formatter (or joins the values in tree order) and is the empty string when every piece is empty. Form submission appends the collector's entry and skips its collected controls; static validation checks the collector instead of its collected controls. A collector is barred when disabled, in a datalist, or without enabled collected controls; it suffers from being missing (required and empty), from bad input (partly filled in), from a custom error, and from every flag of its candidate collected controls. `validationMessage` gives the custom message, a user-agent message, or the first invalid piece's message. `reportValidity()` and interactive validation focus the problem control, and clicking a collector's label focuses its first focusable collected control. A `disabled` collector disables the controls inside it, like a fieldset. `:required`, `:optional`, `:valid`, `:invalid`, `:enabled`, `:disabled`, `:user-valid` and `:user-invalid` match collectors (a collector has user validity when one of its collected controls does and no collected control without it is focused), and the accessibility tree maps the element to the group role.

### Not implemented yet

- `:user-valid` / `:user-invalid` on a collector are re-evaluated for styling when a collected control's validity or user validity changes, but not when focus alone moves between its collected controls, so a style can lag until the next change (`matches()` is always current).
- The user-agent message for an empty or partly filled collector reuses the localized "Please fill out this field." string instead of a new "Please fill out all parts of this field" string.
- `FormControlType()` returns the existing `kOutput` value rather than a new form control type, so autofill and other embedder code see a collector as an output element.
- The accessible name from a `<label>` isn't verified: only the group role is mapped, and labels.html's name check may fail.
- `collector.focus()` from script does nothing; only label activation, `reportValidity()` and interactive validation move focus into a collector.
- The collected controls are recomputed by walking the collector's subtree on each query, and every validity change of a form control walks its ancestors to find a collector, when the feature is on. Cached `willValidate` / validity of the collector are invalidated from SetNeedsValidityCheck, insertion, removal, form owner changes and `name`/`type`/`multiple` changes of descendants; a change this misses would leave them stale (and could hit the cache DCHECKs in ListedElement in a DCHECK build).
- Nothing here was compiled or run: everything was checked by reading.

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
git checkout -b incubator/collector-element 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/collector-element.patch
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
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_collector_element.cc`
- `third_party/blink/renderer/core/html/forms/html_collector_element.h`
- `third_party/blink/renderer/core/html/forms/html_collector_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element_with_state.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element_with_state.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_label_element.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/collector-element/disabled.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/interface.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/labels.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/pseudo-classes.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/collector-element/validation.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/value.html`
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
out/Default/chrome --enable-blink-features=CollectorElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=CollectorElement node tools/run-tests.mjs collector-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/collector-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=CollectorElement wpt_internal/collector-element
```

## Changes since the last patch

Follows the spec's renames: the `pattern` attribute and IDL attribute are now `formatter` (with a new `formatter` entry in html_attribute_names.json5, the same line the formatter-attribute patch adds), and a partly filled collector now reports `badInput` instead of `patternMismatch` (`patternMismatch` only rolls up from the pieces). Adds `:user-valid` / `:user-invalid` for collectors from the spec's user-validity rule, with the collector notified when a collected control's user validity changes. Resynced the wpt_internal copies with the proposal's tests and fixed two of the patch's own edge-case tests.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "collector-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
