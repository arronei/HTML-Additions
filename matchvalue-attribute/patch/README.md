# Try The `matchvalue` attribute in Chromium

This folder holds a Chromium patch that implements [The `matchvalue` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`matchvalue-attribute.patch`](matchvalue-attribute.patch) · <a href="matchvalue-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=matchvalue-attribute), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Last verified | 2026-12-16: it applied, built, and passed 43 of 43 tests |
| Runtime flag | `MatchValueAttribute` |

## Checks

Project Incubator publishes a patch only when it passes all of these on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result |
| --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 43/43 proposal tests; web_tests: All 5 tests ran as expected. |
| Memory safety: no errors under AddressSanitizer | Pending: The AddressSanitizer build and tests are running now. |
| No regressions in existing Chromium tests | Passed: 260 tests ran as expected; 3 others fail on this PC without any patch. |
| Performance: no more than 10% slower (coarse screen) | Pending: Runs after the memory check. |
| Security review | Passed: No new parsing: the attribute value is an ID looked up through the existing element-reference machinery (GetElementAttribute, IdTargetObserver), and values are compared with String equality. The only new state is a lazily created, garbage-collected set of weak references from a matched control to its matching controls; entries can go stale, which only costs an extra validity check. Notifications are not reentrant across controls: a value change asks each matching control to recheck validity, and a validity check never changes a value, so cycles terminate. matchvalue is registered as an element-reflection attribute, which a DCHECK enforced. No IPC, cross-origin access or script during style or layout. The validation message is a fixed string. |

## What the patch implements

Adds the `matchvalue` attribute to `<input>`. An input of type text, search, tel, url, email or password whose `matchvalue` names another such input suffers from a value mismatch while the two values differ: `validity.valueMismatch` is true, the input matches `:invalid`, `validationMessage` asks to enter the same value again, and the form doesn't submit. `matchValue` and `matchValueElement` reflect the attribute. Validity updates when either value changes, and when the attribute, an ID, a type or the tree changes, or the form is reset.

### Not implemented yet

- The validation message is English only.
- Password managers don't yet fill the matching control when they fill the matched one.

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
git checkout -b incubator/matchvalue-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/matchvalue-attribute.patch
```

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

 chrome/browser/about_flags.cc                                                      |   3 +++
 chrome/browser/flag-metadata.json                                                  |   7 +++++
 chrome/browser/flag_descriptions.h                                                 |   6 +++++
 third_party/blink/renderer/core/dom/element.cc                                     |   4 +++
 third_party/blink/renderer/core/html/forms/html_input_element.cc                   | 108 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 third_party/blink/renderer/core/html/forms/html_input_element.h                    |  17 +++++++++++-
 third_party/blink/renderer/core/html/forms/html_input_element.idl                  |   2 ++
 third_party/blink/renderer/core/html/forms/input_type.cc                           |   7 +++++
 third_party/blink/renderer/core/html/forms/listed_element.cc                       |   6 ++++-
 third_party/blink/renderer/core/html/forms/listed_element.h                        |   2 ++
 third_party/blink/renderer/core/html/forms/validity_state.cc                       |   4 +++
 third_party/blink/renderer/core/html/forms/validity_state.h                        |   1 +
 third_party/blink/renderer/core/html/forms/validity_state.idl                      |   1 +
 third_party/blink/renderer/core/html/html_attribute_names.json5                    |   1 +
 third_party/blink/renderer/platform/runtime_enabled_features.json5                 |  14 ++++++++++
 third_party/blink/web_tests/wpt_internal/matchvalue-attribute/edge-cases.html      | 106 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 third_party/blink/web_tests/wpt_internal/matchvalue-attribute/form-submission.html |  55 +++++++++++++++++++++++++++++++++++++++
 third_party/blink/web_tests/wpt_internal/matchvalue-attribute/idl.html             |  72 +++++++++++++++++++++++++++++++++++++++++++++++++++
 third_party/blink/web_tests/wpt_internal/matchvalue-attribute/live-updates.html    |  96 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 third_party/blink/web_tests/wpt_internal/matchvalue-attribute/validity.html        | 155 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 tools/metrics/histograms/enums.xml                                                 |   2 ++
 21 files changed, 667 insertions(+), 2 deletions(-)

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

- [Demo](../polyfill/demo.html): open it in your build with the flag on. Without the polyfill, what you see comes from
  the patch.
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

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "matchvalue-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
