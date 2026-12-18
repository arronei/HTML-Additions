# Try The `reveal` attribute in Chromium

This folder holds a Chromium patch that implements [The `reveal` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`reveal-attribute.patch`](reveal-attribute.patch) · <a href="reveal-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=reveal-attribute), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RevealAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 27/35 proposal tests; web_tests: 4 tests ran as expected, 2 didn't: New failures: wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/css.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 406 tests ran as expected (404 passed, 2 didn't), 9 didn't: 3 of them also fail without the feature. New failures: wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/css.html, wpt_internal/reveal-attribute/hiding.html, wpt_internal/reveal-attribute/idl.html, wpt_internal/reveal-attribute/events.html, wpt_internal/reveal-attribute/type.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 406 tests ran as expected (405 passed, 1 didn't), 3 didn't: 3 of them fail on this PC without any patch. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.css -0.4% overall (slowest story NamedContainerLookup_html_1 12.7%); blink_perf.dom 0.1% overall (slowest story custom_element_default_style_with_shadow_html_1 0.7%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Not passed: No parsing of untrusted input and no new IPC: the attribute is a boolean, the state is a lazily created garbage-collected RevealState (bool, TaskHandle, String) traced from HTMLInputElement, and the toggle task holds the input and event with WrapPersistent, as popovers do. Script (beforetoggle) runs only where events already fire: the blur dispatch, the reveal button's click and the field's keydown default handlers, the revealed setter, form.submit() and the visibility change before visibilitychange; never during style or layout, and paths in the middle of DOM or value changes (RemovedFrom, ParseAttribute, UpdateType, SetValue, PrepareForSubmission before frame->Client()) hide without firing beforetoggle. After script, callers only mark the event handled and return. Nothing is cross-origin. Marked not ok because the privacy rule the spec relies on, that an autofilled password can't be shown until the user edits it, depends on HTMLFormControlElement::IsAutofilled() staying set for every autofill and password manager fill path, which I couldn't verify by reading Blink alone; if some path leaves it clear, someone with brief access to the computer could reveal a saved password. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `reveal` attribute to `<input type=password>`. With it, the field gets the browser's existing reveal button (the PasswordReveal feature's eye icon, shown while the field has a value that wasn't autofilled), which shows and hides the password; Alt+F8 does the same from the keyboard (real key presses only). Revealing changes only the rendering (`-webkit-text-security` is turned off for the inner editor): the type stays `password`, and copy and cut stay blocked. `reveal` reflects the attribute; `revealed` reads the state, can be set to `true` only with transient activation and always to `false`. Revealing fires a cancelable `beforereveal` (`hidden` to `revealed`, a `ToggleEvent`), hiding a non-cancelable one, and a `reveal` event follows in a task, coalesced like popovers' toggle events; `onbeforereveal` and `onreveal` are GlobalEventHandlers attributes. No `beforetoggle` or `toggle` fires. The `::reveal` pseudo-element matches the reveal button (the existing UA shadow element), and the `:revealed` pseudo-class matches while the value shows. The password hides again on blur, before the `submit` event (even if canceled) and on `form.submit()`, when the page becomes hidden, when the value is set by script, reset or autofill, when the type changes, and when the field can no longer be revealed (attribute removed, disabled directly or by a fieldset, removed from the document). Autofilled values can't be revealed until the user edits them.

### Not implemented yet

- The reveal button isn't focusable; Alt+F8 is the only keyboard access, and there's no accessible name or role for the button beyond what the PasswordReveal feature already had. No aria-notify announcement when revealing or hiding.
- `beforereveal` doesn't fire when the password hides because of a value change, a form reset, the `submit` event path, a type change, removal, disabling or the attribute's removal; only `reveal` fires then, so that no script runs in the middle of those DOM and value changes. It does fire for blur, `revealed = false`, the button, Alt+F8, `form.submit()` and page hide.
- Setting the value to the same value also hides the password (the spec says when the value changes).
- Page hide only finds inputs in the document tree, not in shadow trees.
- The password also hides when the window loses focus, because the focused field gets a blur.
- A read-only field's reveal button doesn't respond to clicks (the existing button ignores read-only fields), though `revealed` can still be set.
- The autofill rule relies on `IsAutofilled()`, which user edits clear in `SetValueFromRenderer()`; not verified against the browser-side autofill and password manager flows.
- Spell checking, autocapitalization and input method behavior while revealed weren't checked; they follow the existing PasswordReveal behavior.
- With the PasswordReveal feature also on, its own button logic is used for fields without the attribute, unchanged.
- Not built or run while writing: compiles and behavior are verified by reading only.
- `webexposed` global interface listings will need new baselines for `reveal`, `revealed`, `onbeforereveal` and `onreveal`.
- `::reveal` has no PseudoId of its own: `getComputedStyle(input, '::reveal')` returns the input's style, and the UA style of the button stays on `::-internal-reveal`, so author `::reveal` rules override it by the cascade only.
- The `onbeforereveal` and `onreveal` content attributes aren't mapped to event handlers (the IDL attributes are).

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
git checkout -b incubator/reveal-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/reveal-attribute.patch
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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/editing/editor.cc`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/events/toggle_event.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/password_input_type.cc`
- `third_party/blink/renderer/core/html/forms/password_input_type.h`
- `third_party/blink/renderer/core/html/forms/text_control_inner_elements.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/css.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/hiding.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/resources/reveal.js`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/type.html`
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
out/Default/chrome --enable-blink-features=RevealAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RevealAttribute node tools/run-tests.mjs reveal-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/reveal-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RevealAttribute wpt_internal/reveal-attribute
```

## Changes since the last patch

Second patch (2026-12-17): the events are now `beforereveal` and `reveal` (renamed from `beforetoggle` and `toggle` in the spec), with `onbeforereveal` and `onreveal` on GlobalEventHandlers; `::reveal` is implemented as a pseudo-element matching the reveal button; Alt+F8 now needs a trusted key event. Resynced wpt_internal with the proposal's tests (events.html, idl.html, resources/reveal.js, README.md). In the patch's own edge-cases.html: the event names follow the spec, the removal test waits for the reveal event from revealing before recording (otherwise the two changes coalesce, as the spec says), and Alt+F8 is pressed with eventSender because testdriver-vendor.js can't send F8; new tests cover the event handler attributes and a synthetic Alt+F8.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "reveal-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
