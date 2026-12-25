# Try The `<collector>` element in Chromium

This folder holds a Chromium patch that implements [The `<collector>` element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`collector-element.patch`](collector-element.patch) · <a href="collector-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=collector-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-18. |
| Runtime flag | `CollectorElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 183/183 proposal tests; web_tests: 13 tests ran as expected, 1 didn't: New failures: wpt_internal/collector-element/linked-paste.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 111 tests ran as expected, 2 didn't: 1 of them also fail without the feature. New failures: wpt_internal/collector-element/linked-paste.https.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 99 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `<collector>` element, which joins several controls into one form value, behind the `CollectorElement` runtime feature (implied by the Enable HTML Additions switch).

**Depends on**

- **This patch depends on the linked-form-controls patch: it applies only on top of it.** It uses and extends that patch's link groups in `linked_form_controls.cc`, and its form-submission hunk sits on that patch's.

**Element and API**

- The collector is a listed, labelable, submittable form control, modelled on `<output>` and `<rangegroup>`.
- `HTMLCollectorElement` reflects `disabled`, `name`, `formatter`, `required` and `linked`. It also has `form` (typed `HTMLFormElement?`), `type` ("collector"), `value`, `labels` and the constraint validation API.

**Collected controls**

- These are the collectable inputs (value mode "value") and single selects whose nearest collector ancestor it is and that share its form owner, filtered by the placeholders of its `formatter`.

**Value**

- The value fills the `formatter`, or joins the values in tree order. It is the empty string when every piece is empty.
- The `formatter` is parsed leniently as the spec defines: doubled braces escape, and unmatched braces are literal.
- An unmatched placeholder adds nothing and gets one console warning that names it, until the formatter or the candidate controls change.
- Form submission appends the collector's entry and skips its collected controls.

**Validation**

- Static validation checks the collector instead of its collected controls.
- A collector is barred when disabled, in a datalist, or without enabled collected controls.
- It suffers from being missing (required and empty), from bad input (partly filled in), from a custom error, and from every flag of its candidate collected controls.
- `validationMessage` gives the custom message, or the first invalid piece's message. When the collector's own constraints fail it is a new user-agent message for the whole value, "Please fill out all parts of this field."

**Focus and disabling**

- `reportValidity()` and interactive validation focus the problem control. Clicking a collector's label focuses its first focusable collected control.
- A `disabled` collector disables the controls inside it, like a fieldset.

**Linked collectors**

- A `linked` collector makes its linkable collected controls one link group (step 1 of the link group in Linked Form Controls). Typing, pasting, Backspace, Delete and the arrow keys then move across them, whatever their own `link` attributes say.
- This works with only `CollectorElement` enabled.

**Pseudo-classes**

- `:required`, `:optional`, `:valid`, `:invalid`, `:enabled`, `:disabled`, `:user-valid` and `:user-invalid` match collectors.
- They follow the spec's user-validity rule: at least one collected control has user validity, and either none is focused or every one has it.
- Focus moving into or out of a collected control re-evaluates the collector's styles.

**Accessibility**

- The accessibility tree maps the element to the `group` role, named by its label.

### Not implemented yet

- Depends on the linked-form-controls patch and applies only on top of it (`depends_on`). Its `linked_form_controls.cc` and `.h` are changed here: `LinkGroup()` gains the linked-collector step, `IsLinkedControl()` no longer requires a `link` attribute, and the editing entry points run when either LinkedFormControls or CollectorElement is enabled (the `link` attribute itself still needs LinkedFormControls).
- A control outside a linked collector whose `link` value matches a piece's still lists that piece in its own link group, as Linked Form Controls step 3 says as written (REQUIREMENTS.md, Ambiguities 9); only the piece's side ignores its `link` attribute.
- User validity counts disabled collected controls, as the spec says as written (REQUIREMENTS.md, Ambiguities 3), so a collector with a disabled piece has no user validity while a piece is focused.
- The console warning for an unmatched placeholder is given when the collector's value is computed (the `value` getter, FormData and form submission), not when the attribute is set, so a page that never reads the value gets none (the spec doesn't say when; REQUIREMENTS.md, Ambiguities 4). A rename of a control doesn't reset the warnings, because the spec resets them only when the formatter or the candidate controls change.
- The new `IDS_FORM_VALIDATION_VALUE_MISSING_COLLECTOR` string has no translations and no screenshot `.sha1` (presubmit asks for one), so every locale shows the English text.
- `form` returns null for a form owner that is retargeted to a shadow host through a reference target, where other form controls (typed `HTMLElement?` in Blink) return the host.
- `FormControlType()` returns the existing `kOutput` value rather than a new form control type, so autofill and other embedder code see a collector as an output element.
- Accessibility: the invalid state is exposed from `:invalid`, as for other Blink form controls, not from `:user-invalid` as the spec asks; required is exposed. The name from `<label>` comes from Blink's generic labelable-element path and isn't verified by a build.
- `collector.focus()` from script does nothing; only label activation, `reportValidity()` and interactive validation move focus into a collector.
- Linked collectors inherit Linked Form Controls' own gaps: no user setting to turn off automatic advance, autofill isn't distributed, and dropped text is untested here.
- The collected controls are recomputed by walking the collector's subtree on each query (also for every link group lookup of a piece), and every validity or focus change of a form control walks its ancestors to find a collector, when the feature is on. Cached `willValidate` / validity of the collector are invalidated from SetNeedsValidityCheck, insertion, removal, form owner changes and `name`/`type`/`multiple` changes of descendants; a change this misses would leave them stale (and could hit the cache DCHECKs in ListedElement in a DCHECK build).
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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/collector-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/collector-element.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `third_party/blink/public/strings/blink_strings.grd`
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
- `third_party/blink/renderer/core/html/forms/linked_form_controls.cc`
- `third_party/blink/renderer/core/html/forms/linked_form_controls.h`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/collector-element/README.md`
- `third_party/blink/web_tests/wpt_internal/collector-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/collector-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/collector-element/collected-controls.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/disabled.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/events.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/examples.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/interface.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/labels.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/linked-paste.https.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/linked.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/console-warning-manual.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/linked-manual.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/manual.css`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/collector-element/manual/validation-message-manual.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/pseudo-classes.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/collector-element/validation.html`
- `third_party/blink/web_tests/wpt_internal/collector-element/value.html`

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

Stacked on the linked-form-controls patch (rebased onto `incubator/linked-form-controls`; `depends_on` added), for the spec's `linked` attribute.

**What changed**

- Adds the `linked` content and IDL attribute and implements step 1 of the link group in `linked_form_controls.cc`: the linkable collected controls of a linked collector, in tree order, with the pieces' own `link` attributes ignored; the collected controls still submit nothing, so no joined entry.
- Adds the console warning for unmatched placeholders, once per collector and identifier until the formatter or the candidate controls change.
- Fixes the user-validity rule to the spec's ("at least one has it, and either none is focused or every one has it"; the old rule only looked at the focused piece).
- Invalidates `:user-valid` / `:user-invalid` on the collector when focus alone moves into or out of a collected control (a `SetFocused()` override in `HTMLFormControlElementWithState`), which closes the old styling-lag gap.
- Adds a new localized whole-value message, "Please fill out all parts of this field.", in place of the single-field string.
- Types `form` as `HTMLFormElement?`, as the spec's IDL does.

**Tests**

- Resynced every `wpt_internal` copy byte for byte with the proposal's tests (now 183 subtests in 13 files, plus the manual pages and README/REQUIREMENTS), and added edge-case tests for `form`, the whole-value message, focus-only user-validity styling with a select piece, nested linked collectors, and link groups that follow renames, disabled pieces and removals.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "collector-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `<collector>` element](https://github.com/arronei/HTML-Additions/tree/main/collector-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
