# Try Fielderror element in Chromium

This folder holds a Chromium patch that implements [Fielderror element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`fielderror-element.patch`](fielderror-element.patch) · <a href="fielderror-element.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=fielderror-element), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `FieldErrorElement` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 20/213 proposal tests; web_tests: 2 tests ran as expected, 15 didn't: New failures: wpt_internal/fielderror-element/reset.html, wpt_internal/fielderror-element/report-validity.html, wpt_internal/fielderror-element/reftests/browser-message-direction.html, wpt_internal/fielderror-element/reftests/browser-message.html, wpt_internal/fielderror-element/focus.html, wpt_internal/fielderror-element/rendering.html, wpt_internal/fielderror-element/trees.html, wpt_internal/fielderror-element/submission.html, wpt_internal/fielderror-element/pointer.html, wpt_internal/fielderror-element/accessibility.html, wpt_internal/fielderror-element/live-updates.html, wpt_internal/fielderror-element/when.html, wpt_internal/fielderror-element/edge-cases.html, wpt_internal/fielderror-element/which.html, wpt_internal/fielderror-element/what.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 234 tests ran as expected, 15 didn't: New failures: wpt_internal/fielderror-element/trees.html, wpt_internal/fielderror-element/reftests/browser-message.html, wpt_internal/fielderror-element/reftests/browser-message-direction.html, wpt_internal/fielderror-element/pointer.html, wpt_internal/fielderror-element/focus.html, wpt_internal/fielderror-element/accessibility.html, wpt_internal/fielderror-element/edge-cases.html, wpt_internal/fielderror-element/submission.html, wpt_internal/fielderror-element/rendering.html, wpt_internal/fielderror-element/report-validity.html, wpt_internal/fielderror-element/which.html, wpt_internal/fielderror-element/reset.html, wpt_internal/fielderror-element/when.html, wpt_internal/fielderror-element/live-updates.html, wpt_internal/fielderror-element/what.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 232 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `fielderror` element, which shows a form control's validation message in the page, behind `FieldErrorElement` (implied by HTMLAdditions).

**API**

- `HTMLFieldErrorElement` has reflected `htmlFor` and `match`, and a read-only `control`.
- `control` is the first element with the ID in the element's own tree, also in shadow trees and trees outside the document. It must be a button, input, select, textarea or form-associated custom element.

**Styling**

- `:reported` is computed when it is matched, so `matches()`, `getComputedStyle()`, sibling and `:has()` selectors are right at once.
- The UA rules are `fielderror { display: block; color: light-dark(#b3261e, #ffb4ab) }` and `fielderror:not(:reported) { display: none }`.

**When a message is reported**

- A per-document registry keeps "report requested" for every submittable element, and the user validity of buttons and form-associated custom elements. A form reset clears both.
- Report requested is set in one step after the last `invalid` event, by `reportValidity()`, `form.reportValidity()` and interactive validation, and never by `checkValidity()`.
- That user validity is set by a submission, before the checks.
- Changes to validity, user validity, IDs (through an `IdTargetObserver` on `for`), `for`, `match`, insertion and removal invalidate every `fielderror` element of the document.
- A message whose user validity came from a press or tap that moved the focus (`MouseEventManager::HandleMouseFocus`) waits until a task after the `pointerup`, `pointercancel`, `mouseup` or `click` that follows. So the click and its activation behavior happen first. Report requested skips the wait.

**The message**

- The browser message is the fallback of a slot in a user agent shadow tree, in a span with `dir=auto` and `lang` set to the browser's or the page's language.
- The children are assigned to the slot only when the element has its own message.
- The text is brought up to date at the start of each style update.

**The browser's bubble**

- The bubble is suppressed, after a style and layout update, for a control (or any button of its radio group) whose reporting `fielderror` element is visibly rendered.
- The message is then scrolled into view with the control.

**Accessibility**

- The message is appended to the control's description, unless `aria-describedby` already names the element.
- The control (every button of a radio group) is exposed as invalid, unless the author's `aria-invalid` says otherwise.
- The element has no role of its own.

### Not implemented yet

- `match` knows the ValidityState flags of the HTML Standard only: `valueMismatch` from the matchvalue-attribute patch matches nothing yet (a TODO in `MatchesProblemsOf()`).
- No polite announcement of a message that appears after the user leaves a field (#a11y, a should).
- Report requested and the user validity of buttons and custom elements live in a per-document registry: an element adopted into another document loses them.
- The user validity of `textarea`, `select`, checkboxes and radio buttons comes from Blink's existing `:user-invalid` state, as the spec's ambiguity 1 allows; a radio group's user validity is per button.
- The pointer wait ends one task after the pointerup, pointercancel, mouseup or click that follows the press. A page that stops those events at the window in the capture phase before Blink's listener runs keeps the wait until the next one.
- Every change to a form control's validity in a document with fielderror elements invalidates all of them, and finding the reporting element is linear in the number of fielderror elements, so a form with very many messages costs O(n^2) per change.
- The browser message's text is updated at the start of a style update of a rendered document; in a document without a view (or a throttled frame) the shadow text can be stale, though `:reported` is always right.
- Not verified by reading alone: whether testdriver's computed role of an empty fielderror element whose only content is the user agent shadow span is `generic` (it may be reported as ignored), and the timing of the tap subtests in content_shell.
- Collector elements (collector-element patch) aren't submittable elements here, so a fielderror can't name a collector yet.
- No use counter.
- A page capture listener on window that stops propagation of pointerup, mouseup or click can prolong the wait before a message shows.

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
git checkout -b incubator/fielderror-element 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/fielderror-element.patch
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
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_field_error_element.cc`
- `third_party/blink/renderer/core/html/forms/html_field_error_element.h`
- `third_party/blink/renderer/core/html/forms/html_field_error_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_control_element_with_state.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_tag_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/input/mouse_event_manager.cc`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/README.md`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/focus.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/idl.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/live-updates.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/manual/bubble-manual.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/manual/manual.css`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/manual/manual.js`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/parsing.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/pointer.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/reftests/browser-message-direction-ref.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/reftests/browser-message-direction.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/reftests/browser-message-ref.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/reftests/browser-message.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/rendering.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/report-validity.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/reset.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/submission.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/trees.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/what.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/when.html`
- `third_party/blink/web_tests/wpt_internal/fielderror-element/which.html`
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
out/Default/chrome --enable-blink-features=FieldErrorElement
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=FieldErrorElement node tools/run-tests.mjs fielderror-element
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/fielderror-element/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=FieldErrorElement wpt_internal/fielderror-element
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "fielderror-element patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Fielderror element](https://github.com/arronei/HTML-Additions/tree/main/fielderror-element) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
