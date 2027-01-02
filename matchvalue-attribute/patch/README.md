# Try The `matchvalue` attribute in Chromium

This folder holds a Chromium patch that implements [The `matchvalue` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`matchvalue-attribute.patch`](matchvalue-attribute.patch) · <a href="matchvalue-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=matchvalue-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 122 of 122 tests |
| Runtime flag | `MatchValueAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 122/122 proposal tests; web_tests: All 8 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 270 tests ran as expected (269 passed, 1 didn't), 4 didn't: 4 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 262 tests ran as expected (261 passed, 1 didn't), 4 didn't: 3 of them also fail without the feature. 1 is flaky in Chromium with or without the patch. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0.7% overall (slowest story clone_node_containing_form_elements_inserted_into_collection_html_1 1.6%); blink_perf.parser -0.2% overall (slowest story query_selector_all_id_deep_html_1 8.8%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/matchvalue-attribute 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/matchvalue-attribute.patch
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

## Firefox

There is also a patch for Firefox. It's updated by hand, not every day.

| | |
| --- | --- |
| Patch | [`matchvalue-attribute-firefox.patch`](matchvalue-attribute-firefox.patch) · <a href="matchvalue-attribute-firefox.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=matchvalue-attribute&version=firefox) |
| Firefox revision | [`9975a48108caefa3dcf47a16051709f4f54144ce`](https://github.com/mozilla-firefox/firefox/commit/9975a48108caefa3dcf47a16051709f4f54144ce) |
| Status | Built and tested 2026-12-30: 141 of 141 tests pass |
| Preference | `dom.input.matchvalue.enabled`, off by default |

| Check | Result |
| --- | --- |
| Works: the tests in the patch pass | Passed: 141/141: the proposal's tests, and more for trees outside a document. |
| Memory safety: no errors under AddressSanitizer | Passed: The patch's 141 tests and Firefox's constraint validation, input element and form submission tests (264 files), with the preference on: nothing unexpected, no memory errors, and no leaks reported. The debug build's own count of leaked objects wasn't available. |
| No regressions in existing Firefox tests | Passed: Firefox's own form tests, with the preference off: 4 tests fail, and the same 4 fail without the patch. The constraint validation tests, with it on: nothing unexpected. |
| Performance | Not run yet |

Follow Mozilla's guide to [building Firefox](https://firefox-source-docs.mozilla.org/setup/index.html), then apply the patch in
your checkout and build:

```sh
git fetch origin 9975a48108caefa3dcf47a16051709f4f54144ce
git checkout -b incubator/matchvalue-attribute 9975a48108caefa3dcf47a16051709f4f54144ce
git am path/to/matchvalue-attribute-firefox.patch
./mach build
```

To turn the feature on, open `about:config` in your build and set `dom.input.matchvalue.enabled` to true, or start it with:

```sh
./mach run --setpref dom.input.matchvalue.enabled=true
```

To run the tests, which turn it on themselves:

```sh
./mach wpt testing/web-platform/mozilla/tests/html/semantics/forms/matchvalue-attribute
```

### Not implemented yet in Firefox

- In a tree outside a document, `:valid` and `:invalid` can be out of date until script asks for validity or the form is checked.
- Changes to a shadow root's reference target aren't followed. That feature is off by default in Firefox.
- As in the Chromium patch, password managers don't fill the matching control, and `ElementInternals.validity.valueMismatch` is always false.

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
