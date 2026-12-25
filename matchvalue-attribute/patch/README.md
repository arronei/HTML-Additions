# Try The `matchvalue` attribute in Chromium

This folder holds a Chromium patch that implements [The `matchvalue` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`matchvalue-attribute.patch`](matchvalue-attribute.patch) · <a href="matchvalue-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=matchvalue-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-16. |
| Runtime flag | `MatchValueAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 117/119 proposal tests; web_tests: 6 tests ran as expected, 2 didn't: New failures: wpt_internal/matchvalue-attribute/validation-message.optional.html, wpt_internal/matchvalue-attribute/form-submission.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 268 tests ran as expected (267 passed, 1 didn't), 5 didn't: 3 of them also fail without the feature. New failures: wpt_internal/matchvalue-attribute/form-submission.html, wpt_internal/matchvalue-attribute/validation-message.optional.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 262 tests ran as expected (261 passed, 1 didn't), 3 didn't: 3 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `matchvalue` attribute to `<input>`, which makes an input invalid until its value matches another input's.

**Validation**

- It applies to an input of type text, search, tel, url, email or password whose `matchvalue` names another such input.
- While the two values differ, `validity.valueMismatch` is true, the input matches `:invalid`, `validationMessage` asks to enter the same value again, and the form doesn't submit.

**API**

- `matchValue` and `matchValueElement` reflect the attribute.

**Keeping it up to date**

- Validity updates at once, and with it `:valid`, `:invalid`, `:user-invalid` and the form's and fieldsets' state.
- It does so when either value changes, when either control's form is reset, and when the attribute, `matchValueElement`, an ID, either control's type or the tree changes.
- Tree changes include inserting or removing either control, or the element set through `matchValueElement`.

### Not implemented yet

- The validation message is English only, and doesn't name the matched control (the spec allows but doesn't require that).
- Password managers don't yet fill the matching control when they fill the matched one.
- `ElementInternals.validity.valueMismatch` is always false: `ValidityStateFlags` has no `valueMismatch` (the spec's open issue on custom elements).
- The spec's non-normative "For later" ideas (ignoring capitals, more kinds of control) aren't implemented.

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
git checkout -b incubator/matchvalue-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/matchvalue-attribute.patch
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
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.h`
- `third_party/blink/renderer/core/html/forms/validity_state.cc`
- `third_party/blink/renderer/core/html/forms/validity_state.h`
- `third_party/blink/renderer/core/html/forms/validity_state.idl`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/form-submission.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/live-updates.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/manual/autofill-manual.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/no-filling.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/trees.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/validation-message.optional.html`
- `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/validity.html`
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
out/Default/chrome --enable-blink-features=MatchValueAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=MatchValueAttribute node tools/run-tests.mjs matchvalue-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/matchvalue-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=MatchValueAttribute wpt_internal/matchvalue-attribute
```

## Changes since the last patch

Resynced the proposal's tests, with no code change.

- No code change: the message is one fixed text, and disabled and read-only matched controls were already compared.
- Resynced the proposal's tests to a80a40a: new subtests for the type-to-confirm example (a read-only or disabled first field is still compared), for the message falling back to one without a name (never the ID or name attribute), and for a read-only or disabled matched control compared at every moment, plus `validation-message.optional.html`, which checks the optional naming of the matched control and is expected to fail (the patch's message never names it).

**Before that**

- Synced with the rewritten tests (43 to 112 subtests, now checking that `:valid`/`:invalid` and the applied style are right at once).
- The matching control is now restyled at once when the matched control changes type (the matched control now notifies its matching controls from `UpdateType`), when the matching control itself is inserted or removed (its ID is looked up in its new tree), and when an element set through `matchValueElement` is inserted again.
- A matching control now registers with an element set through `matchValueElement` while that element is out of the tree, and with an input that isn't matchable yet, so a later insertion or type change reaches it.
- The spec change in ee1b07c (the message may name the field, the type-to-confirm example) needs no code change: naming is optional, and disabled and read-only matched controls were already compared.
- Tests resynced (new: `trees.html`, `no-filling.html`, `resources/helpers.js`, manual pages); `edge-cases.html` gained tests for those three paths.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "matchvalue-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `matchvalue` attribute](https://github.com/arronei/HTML-Additions/tree/main/matchvalue-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
