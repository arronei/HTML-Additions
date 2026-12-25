# Try Related checkboxes: the `relationfor` and `mirror` attributes in Chromium

This folder holds a Chromium patch that implements [Related checkboxes: the `relationfor` and `mirror` attributes](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`relation-attribute.patch`](relation-attribute.patch) · <a href="relation-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=relation-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-17. |
| Runtime flag | `RelationAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 119/122 proposal tests; web_tests: 9 tests ran as expected, 5 didn't: New failures: wpt_internal/relation-attribute/parent.html, wpt_internal/relation-attribute/mirror.html, wpt_internal/relation-attribute/forms.html, wpt_internal/relation-attribute/updates.html, wpt_internal/relation-attribute/in-step.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 263 tests ran as expected (262 passed, 1 didn't), 8 didn't: 3 of them also fail without the feature. New failures: wpt_internal/relation-attribute/parent.html, wpt_internal/relation-attribute/mirror.html, wpt_internal/relation-attribute/updates.html, wpt_internal/relation-attribute/forms.html, wpt_internal/relation-attribute/in-step.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 254 tests ran as expected (253 passed, 1 didn't), 3 didn't: 3 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `relationfor` and `mirror` attributes to `<input type=checkbox>`, for parent checkboxes and checkboxes that stay in step. They are behind the `RelationAttribute` runtime feature (implied by the Enable HTML Additions switch), with reflecting `relationFor` and `mirror` IDL attributes.

**Groups, parents and children**

- A checkbox group is every checkbox with the same non-empty name, form owner and tree.
- Its parent is the first checkbox in tree order, with the group's form owner and tree, whose `relationfor` is exactly the group's name. It may be outside the group.
- Its children are the other members without `mirror`.

**The parent's state**

- The parent shows checked, unchecked or indeterminate from its counted children: those that aren't disabled, or all of them if every one is.
- A child that is itself an indeterminate parent counts as mixed, so parents nest to any depth.
- Parents are updated at once whenever a child's checkedness changes for any reason, a child becomes disabled or enabled (own attribute or fieldset), or checkboxes join or leave a group (insertion, removal, name, type, `relationfor`, `mirror`, form owner).
- A parent's reset or `checked`-attribute change recomputes it.

**Clicking and setting `checked`**

- Clicking a parent or setting its `checked` checks or unchecks every enabled descendant and updates the parents above it.

**Mirrored checkboxes**

- They take the clicked one's checkedness.
- Ones that differ are brought into step with the first in tree order when one joins or leaves, gains or loses `mirror`, or is reset or changed by its `checked` attribute.

**Events**

- A click fires `input` and `change` at the clicked checkbox, and then, as trusted events in tree order, at every other checkbox whose checkedness or indeterminate state the click changed.
- That includes parents above a clicked child. Their state is saved when the click starts, since they already change in the legacy-pre-activation behavior.

**Accessibility**

- A parent is exposed as controlling its children (`kControlsIds`), unless the author wrote `aria-controls`.

### Not implemented yet

- Group lookup walks the whole tree (or shadow tree) on every checkbox change while the feature is on, and nested parents repeat it per level, so pages with many named checkboxes do quadratic work during parsing, reset and bulk changes. A real implementation would keep a group registry like `RadioButtonGroupScope`.
- The accessibility "controls" relation is computed when the parent is serialized; it is refreshed only when the parent's own state changes, not when children join or leave without changing it.
- Propagating through nested parents is recursive (one frame per level); extremely deep trees could exhaust the stack.
- The spec's open issues (cycles, a checkbox with both attributes, a mirrored checkbox that joins first, a parent with only disabled children under another parent, when each direction updates, warnings for an ID in relationfor) are implemented as the current text says, with no console warnings.
- Events at the parents above a clicked child follow the tests and the spec's events example (REQUIREMENTS.md ambiguity 6): the parents' state is saved when the click starts and compared after propagation; the algorithm as written would fire none.
- `webexposed` interface listings aren't updated for the new IDL attributes.
- No use counter.
- Not compiled or run while writing: checked by reading only.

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
git checkout -b incubator/relation-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/relation-attribute.patch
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
- `third_party/blink/renderer/core/html/forms/checkbox_input_type.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type_view.cc`
- `third_party/blink/renderer/core/html/forms/input_type_view.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/activation.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/forms.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/groups.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/in-step.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/mirror.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/nesting.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/parent.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/propagation.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/reftests/nested-and-mirrored-ref.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/reftests/nested-and-mirrored.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/reftests/parent-states-ref.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/reftests/parent-states.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/updates.html`
- `third_party/blink/web_tests/wpt_internal/relation-attribute/user-input.html`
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
out/Default/chrome --enable-blink-features=RelationAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RelationAttribute node tools/run-tests.mjs relation-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/relation-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RelationAttribute wpt_internal/relation-attribute
```

## Changes since the last patch

Rewritten for the reviewed spec, with new `relationfor` and `mirror` attributes.

**What changed**

- Rewritten for the reviewed spec (HTML-Additions e163da7): `relation=parent|linked` is replaced by `relationfor` (names the group a checkbox is the parent of, so parents can sit outside their group and nest) and a boolean `mirror`; the `relation` IDL attribute and its keywords are gone.
- New:
  - Nested parents and the mixed state.
  - Disabled children skipped and not counted (updated when a child or fieldset changes disabledness).
  - Input and change fire, as trusted events in tree order, at every other checkbox a click changed, including parents that only became or stopped being indeterminate.
  - The parent is updated at once on a child's change for any reason, including before click listeners.
  - Mirrored checkboxes are brought into step with the first in tree order when they join, leave, are reset or change by their checked attribute.
  - A parent is exposed to accessibility as controlling its children.

**Tests**

- `wpt_internal` tests resynced from the proposal (11 test files, 2 reftests, a manual test and `resources/helpers.js`) and `edge-cases.html` rewritten.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "relation-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Related checkboxes: the `relationfor` and `mirror` attributes](https://github.com/arronei/HTML-Additions/tree/main/relation-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
