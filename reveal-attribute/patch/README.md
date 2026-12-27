# Try The `reveal` attribute in Chromium

This folder holds a Chromium patch that implements [The `reveal` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`reveal-attribute.patch`](reveal-attribute.patch) · <a href="reveal-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=reveal-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | Verified 2026-12-18: it applied, built, and passed 186 of 187 tests |
| Runtime flag | `RevealAttribute,CSSRevealedPseudoClass` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 35/35 proposal tests; web_tests: All 6 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 406 tests ran as expected (404 passed, 2 didn't), 9 didn't: 3 of them also fail without the feature. New failures: wpt_internal/reveal-attribute/edge-cases.html, wpt_internal/reveal-attribute/css.html, wpt_internal/reveal-attribute/hiding.html, wpt_internal/reveal-attribute/idl.html, wpt_internal/reveal-attribute/events.html, wpt_internal/reveal-attribute/type.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 406 tests ran as expected (405 passed, 1 didn't), 3 didn't: 3 of them fail on this PC without any patch. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.css -0.4% overall (slowest story NamedContainerLookup_html_1 12.7%); blink_perf.dom 0.1% overall (slowest story custom_element_default_style_with_shadow_html_1 0.7%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Not passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `reveal` attribute to `<input>`, which gives a field a button that shows and hides its value.

**Password fields**

- The field gets a reveal button (the PasswordReveal feature's eye icon, as a UA shadow element) that shows and hides the password.

**Masked text fields**

- A text, search, tel, url or email field becomes a masked text field with the same button, whatever the case of `type`, also with no or an unknown `type`.
- While the field is obscured and not revealed, the inner editor is drawn with `-webkit-text-security: disc`. It is set in `CreateInnerEditorStyle()` after the cascade, so no author style, `!important` or not, unmasks it.
- It keeps its type, validation, selection API and submission.
- Copying, cutting and dragging its text are blocked as for a password field.
- Spell checking and autocorrection are off (also in the IME flags), and autocapitalization is none.
- Its value isn't restored in session history, and accessibility exposes it as protected like a password field.

**The reveal button**

- It is a tab stop of its own. Tab in the field (a real key press) moves to it when it is rendered and the field can be revealed or is revealed, while `activeElement` stays the input and no `blur` fires.
- Space or Enter then reveals or hides, Shift+Tab goes back to the field, Tab moves on, and a focus ring is drawn with a UA class.
- Alt+F8 still toggles.

**API**

- `reveal` reflects the attribute.
- `revealed` reads the state. It can always be set to `false`, and to `true` only with transient activation on a field that can be revealed. Otherwise a console warning says why, and nothing throws.
- `onbeforereveal` and `onreveal` are `GlobalEventHandlers` attributes and HTML content attributes.

**Revealing and events**

- Revealing changes only the rendering: the type stays as it is, and copy and cut stay blocked.
- Revealing fires a cancelable `beforereveal` (`hidden` to `revealed`, a `ToggleEvent`) and stops if a listener changed the type's state. Hiding fires a non-cancelable one.
- A `reveal` event follows in a task, coalesced like popovers' toggle events.

**When the value hides again**

- On blur, on form reset, when script sets a different value, when the page becomes hidden, on any change of the type's state, and when the field can no longer be revealed.
- Before the `submit` event (even if canceled) and on `form.submit()`.
- `beforereveal` fires at once for blur, submission, reset, the value setter and page hide.
- It fires in the reveal event's task, just before `reveal`, when the value hides in the middle of a DOM or value change: attribute, type, disabled, removal, the `value` attribute, `setRangeText()` or autofill.
- Autofilled values can't be revealed until the user edits them.

**Styling**

- The `masked-character` property (`auto | disc | circle | square | star | heart | <string>`, inherited, discrete) chooses the character drawn for each grapheme cluster of an obscured field's value. A string that isn't one grapheme cluster that draws something behaves as `auto`.
- `::reveal` matches the reveal button, and `:revealed` matches while the value shows.

### Not implemented yet

- `beforereveal` fires late, in the reveal event's task just before `reveal` and after the state changed, when the value hides in the middle of a DOM or value change: the `reveal` or `type` attribute, disabling (also by a fieldset), removal, the `value` attribute, `setRangeText()` and autofill.
  - The spec fires it synchronously there (REQUIREMENTS.md Ambiguity 1); Blink doesn't run script inside those changes.
  - The proposal's tests for these wait two tasks and pass either way.
- The reveal button's tab stop is handled in the field's keydown: Shift+Tab from the next element lands on the field, not on its button; any key other than Tab, Shift+Tab, Space and Enter moves focus back from the button to the field and goes to the field; the button isn't exposed to accessibility as a focused toggle button, and `:focus`/`:focus-visible` match the field while the button has focus. No accessible name, role or pressed state for the button beyond what PasswordReveal already had, and no aria-notify announcement when revealing or hiding.
- The reveal attribute's button is drawn whenever the attribute is present, also while the value is empty or autofilled (clicks and the tab stop check whether the field can be revealed).
- Form reset hides every revealed field of the form, also when the reset doesn't change its value.
- Page hide only finds inputs in the document tree, not in shadow trees.
- The password also hides when the window loses focus, because the focused field gets a blur.
- A read-only field's reveal button doesn't respond to clicks (the existing button ignores read-only fields), though `revealed` can still be set.
- Autofill: a value that autofill or a password manager filled in stays hidden until the user types or deletes in the field. The known limits:
  - A value that script sets after a fill stays hidden too, also after the field was emptied or the form was reset, until the user edits it. So a page that handles every key itself and sets the value never gets a field that can be revealed again.
  - A password that the browser generated stays hidden even after the user edits it, because the browser marks it as filled in again after each edit.
  - While autofill pastes into a field, a page that moves the focus to another autofilled field gets the text pasted there, and that other field can then be revealed.
  - Whether the browser saves a masked text field's value in form history wasn't checked (the browser side doesn't know the field is masked).
- Masked text fields: autocorrection and spell checking are turned off through the IME flags, but on-screen keyboards' predictive text and learning depend on the platform honoring them.
- `masked-character`: keywords map to U+2022, U+25E6, U+25AA, U+2217 and U+2665; `auto` keeps the `-webkit-text-security` character (U+2022 for disc), so an author `-webkit-text-security: circle` or `square` still changes a password field's character (Ambiguity 18). It isn't exposed in Typed OM as a string.
- With the PasswordReveal feature also on, its own button logic is used for password fields without the attribute, unchanged; it doesn't follow this spec's rules for a user agent's own button (#ua-button).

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
git checkout -b incubator/reveal-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/reveal-attribute.patch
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
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.cc`
- `third_party/blink/renderer/core/editing/commands/editor_command.cc`
- `third_party/blink/renderer/core/editing/editing_utilities.cc`
- `third_party/blink/renderer/core/editing/editor.cc`
- `third_party/blink/renderer/core/editing/editor_key_bindings.cc`
- `third_party/blink/renderer/core/editing/ime/input_method_controller.cc`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/events/toggle_event.cc`
- `third_party/blink/renderer/core/exported/web_element.cc`
- `third_party/blink/renderer/core/html/forms/base_text_input_type.cc`
- `third_party/blink/renderer/core/html/forms/base_text_input_type.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/password_input_type.cc`
- `third_party/blink/renderer/core/html/forms/password_input_type.h`
- `third_party/blink/renderer/core/html/forms/search_input_type.cc`
- `third_party/blink/renderer/core/html/forms/text_control_element.cc`
- `third_party/blink/renderer/core/html/forms/text_control_inner_elements.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_text.cc`
- `third_party/blink/renderer/core/layout/layout_text.h`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/webexposed/css-properties-as-js-properties-expected.txt`
- `third_party/blink/web_tests/webexposed/css-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/autofill.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/css.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/examples.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/hiding.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/listener-exceptions.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/manual/masked-field-manual.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/manual/password-field-manual.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/manual/reveal-button-manual.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/masked.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/rendering.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/resources/blank.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/resources/manual.js`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/resources/reveal.js`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/type-clipboard.https.html`
- `third_party/blink/web_tests/wpt_internal/reveal-attribute/type.html`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`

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
out/Default/chrome --enable-blink-features=RevealAttribute,CSSRevealedPseudoClass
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RevealAttribute,CSSRevealedPseudoClass node tools/run-tests.mjs reveal-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/reveal-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RevealAttribute,CSSRevealedPseudoClass wpt_internal/reveal-attribute
```

## Changes since the last patch

Event handler attributes.

**What changed**

- The `onbeforereveal` and `onreveal` attributes now work on SVG and MathML elements too, as other event handler attributes do. Before, only HTML elements had them. They still do nothing while the feature is off (`HTMLElement::TriggersForAttributeName()`).

**Tests**

- `edge-cases.html` adds a subtest for the event handler attributes on HTML, SVG and MathML elements.
- Chromium's own lists of exposed interfaces, element properties and CSS properties (`web_tests/webexposed/`) have the patch's new names.

**Before that**

A password that autofill filled in or suggests stays hidden until the user edits it.

- Before, while a field was revealed, pointing at an autofill suggestion drew the suggested password in the clear. A suggestion is now always masked, also in a masked text field.
- Before, a page's script could make an autofilled value revealable, for example by reformatting it. Now only an edit by the user does that. Script commands, a form reset, a copy of the field and autofill's own paste don't.
- New web test: `autofill.html`.

**Earlier**

`getComputedStyle(input, '::reveal')` returns the reveal button's style.

- `::reveal` now has a pseudo-element ID of its own, as `::file-selector-button` has. Before, it returned empty values.
- Developer tools name the button `::reveal`.

Tests resynced from the proposal: `masked.html` now gives the password field reveal too, so its `scrollWidth` comparison is like for like (the known test problem is gone).

- Made `:revealed` the one pseudo-class shared with hidden-visually.
- `:revealed` is one pseudo-class shared with hidden-visually, as both specs say: it matches an input whose value is revealed or an element with hidden="until-focus" while it shows (either is enough).
- Both patches carry the same shared code (a `CSSRevealedPseudoClass` runtime feature implied by HTML Additions, and `Element::MatchesRevealedPseudoClass()`), so they stack cleanly; with one patch alone it covers that patch's case.
- The flag now lists `CSSRevealedPseudoClass` too, so turning on this proposal alone also turns on `:revealed`.
- `::reveal` is now looked up before the pseudo-class table.

**Third patch (2026-12-22)**

- For the spec change "masked text fields, masked-character, tab stop, console warning" and the rewritten tests (proposal 541559a): `reveal` now also applies to text, search, tel, url and email fields, which it masks by element state (the inner editor's text security, set after the cascade) and gives the reveal button (moved from `PasswordInputType` to `BaseTextInputType`, with `SearchInputType` creating it too).
- Masked text fields block copy, cut and drag, turn spell checking, autocorrection and autocapitalization off, aren't restored in session history and are protected for accessibility.
- New `masked-character` property (`CSSSampleId` 1020, keywords `star` and `heart`), drawn by `LayoutText`'s secure text, which now takes a mask string.
- The reveal button is a tab stop while `activeElement` stays the input (keydown handling in `HTMLInputElement`, with a UA focus ring), and Alt+F8 moved there too.
- A refused `revealed = true` warns in the console.
- Revealing stops if a `beforereveal` listener changed the type's state.
- Hiding now always fires `beforereveal`: at once for submission (now after the password manager is told, just before the `submit` event), form reset (new), the value setter (only when the value changes) and blur, and late, with the reveal event, where script can't run.
- The `value` attribute and `setRangeText()` now hide the value, moved from `PasswordInputType::DidSetValue` to `HTMLInputElement::SetValue`.
- `onbeforereveal` and `onreveal` content attributes are now event handlers.
- UA styles for the button on any field with `reveal`, behind `@supports blink-feature(RevealAttribute) or blink-feature(HTMLAdditions)`.
- Resynced `wpt_internal` with the proposal's tests (new: `examples.html`, `listener-exceptions.html`, `masked.html`, `rendering.html`, `type-clipboard.https.html`, manual/, `resources/blank.html` and `manual.js`, `REQUIREMENTS.md`, `baseline-passes.json`).
- `edge-cases.html`: the first test now uses types that are neither password nor text-like, with a control field revealed by the same click; new tests for Shift+Tab, Space and Enter on the focused button, typing while it is focused, a synthetic Tab, removing reveal while the button is focused, Alt+F8 in a masked text field, attribute changes on a masked text field, setting the same value, the late beforereveal, changing masked-character, masked-character outside obscured fields, and copying a masked text field.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "reveal-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `reveal` attribute](https://github.com/arronei/HTML-Additions/tree/main/reveal-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
