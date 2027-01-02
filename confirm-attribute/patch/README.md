# Try The `confirm` attribute in Chromium

This folder holds a Chromium patch that implements [The `confirm` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`confirm-attribute.patch`](confirm-attribute.patch) · <a href="confirm-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=confirm-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 119 of 119 tests |
| Runtime flag | `ConfirmAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 119/119 proposal tests; web_tests: All 13 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 173 tests ran as expected (170 passed, 3 didn't), 5 didn't: 5 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 160 tests ran as expected (157 passed, 3 didn't), 5 didn't: 5 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `confirm` attribute to buttons and links, which asks the user before the element's action runs. It works on `<button>`, `<input type=submit|image|reset|button>`, `<a href>` and `<area href>`.

**The prompt**

- When the attribute isn't empty, activating the element opens an in-page modal prompt instead of running its action. It doesn't block script.
- The prompt is a user-agent `<dialog>` in the top layer with a `::backdrop`, with role `alertdialog`, named by the message.
- `::confirm` and `::confirm::backdrop` style the box and its backdrop. The box inherits from the element that asked, wherever that element is, including in a shadow tree.
- It holds the message (line breaks kept), a Cancel button, and a confirm button labeled with the element's name. `::confirm-message`, `::confirm-cancel` and `::confirm-accept` style them, and their default layout is in Chromium's html.css.
- The rest of the document is inert. Focus starts on Cancel, or on the prompt itself if the page hides Cancel, and returns to the previously focused element when the prompt closes.
- Activating the element again while its prompt is open doesn't open another.

**The answer**

- The answer fires a bubbling, non-cancelable `confirm` or `decline` event at the element. Esc or another close request declines.
- Only after `confirm` does the action run, with the transient activation of the click on the confirm button. That is submitting or resetting the form, running a `commandfor` command, toggling a `popovertarget` popover, or following or downloading the link.

**Changes while the prompt is open**

- Removing the element, an ancestor or its shadow host closes its prompt at once, without an answer, giving focus back.
- At each rendering update, after the page's animation frame callbacks, a prompt whose element can no longer ask closes as declined, in tree order. Activating the confirm button of such an element declines.
- An element can no longer ask when its attribute was removed or emptied, it is a link without `href`, an input changed to a type the attribute doesn't apply to, or a disabled button or input.

**Links and forms**

- Links opened in a new tab or window with a modifier key or a middle click ask first in the page, and then open where the user chose.
- A submit button or input with a form owner asks after constraint validation and before the `submit` event, so it covers clicks, implicit submission and `requestSubmit(button)`.
- `requestSubmit()` and `form.submit()` don't ask.

**API**

- `confirmMessage` reflects the attribute on all four interfaces.
- `onconfirm` and `ondecline` are on `GlobalEventHandlers`, and work as content attributes on HTML elements.

### Not implemented yet

- `::confirm` is a `<dialog>` in a user-agent shadow root of the `<html>` element, styled as the pseudo-element of the element that asked. Author rules for `::confirm`, its parts and `::confirm::backdrop` apply to it, and it inherits from that element. Every style update of the document while a prompt is open restyles the prompt.
- If the element that asked isn't rendered (`display: none`), its prompt inherits from `<html>` instead. If a container query restyles that element during layout, the prompt follows one rendering update later.
- `@container` rules for `::confirm` look for containers around the prompt's place in the document (`<html>`), not around the element that asked. Transition and animation events of `::confirm` aren't fired at the element that asked.
- That shadow root is created the first time a prompt opens in a document and stays: it puts `<html>`'s children in a slot, which rebuilds the layout tree once, and a child of `<html>` with a `slot` attribute stops rendering.
- Opening the prompt is `showModal()` on that dialog, so like any modal dialog it closes open `popover=auto` popovers (a confirm button inside a menu popover closes the menu), and the dialog counts in the `<dialog>` use counter.
- Clicks on the prompt's buttons don't bubble into the page, but capturing listeners on the window, the document or `<html>` still see them, targeted at `<html>` (as for any user-agent shadow tree).
- `document.activeElement` is the `<html>` element while focus is in the prompt (the proposal's `prompt.html` only checks that it isn't the element; the spec doesn't say what it is).
- The confirm button's label approximates the accessible name (`aria-label`, then an input's value or alt text, then the element's text), without `aria-labelledby` or `title`. "Cancel" and "OK" aren't localized.
- In a document whose root isn't `<html>`, or that isn't fully active, there's nowhere to show the prompt: the action doesn't run and no event fires.
- If the user confirms after the element changed in a way that still lets it ask (for example it lost its form owner), the action uses the element's state at that time.
- To notice changes while a prompt is open, the patch asks for an internal animation frame at every rendering update while any prompt is open, so the page keeps producing frames until the prompt closes.
- "Open link in new tab" and other browser context menu commands, which run in the browser process, don't ask; only modifier-key and middle clicks do.
- Only `removeChild()`/`remove()` and replacing all of an ancestor's children (`textContent`, `innerHTML`) close a prompt at once. Other removals (the parser, `replaceChild()`, `replaceWith()`) still close it in a task, so focus comes back and the page stops being inert a task later.
- The `confirm` attribute isn't added to the browser's list of translatable attributes (that list lives in the translate component, outside Blink).
- Only the `CleanUpActivationBehavior` path (shipped) asks for buttons and inputs; the legacy `DOMActivate` path doesn't.
- An animation of `::confirm` that is still kept after its prompt has closed gives `<html>` as its `effect.target`, not the element that asked.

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
git checkout -b incubator/confirm-attribute 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/confirm-attribute.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/animation/keyframe_effect.cc`
- `third_party/blink/renderer/core/css/css_computed_style_declaration.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/element_resolve_context.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/css/selector_filter.cc`
- `third_party/blink/renderer/core/css/style_scope_frame.cc`
- `third_party/blink/renderer/core/dom/container_node.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/confirm_prompt.cc`
- `third_party/blink/renderer/core/html/confirm_prompt.h`
- `third_party/blink/renderer/core/html/forms/html_button_element.cc`
- `third_party/blink/renderer/core/html/forms/html_button_element.h`
- `third_party/blink/renderer/core/html/forms/html_button_element.idl`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/html_anchor_element.cc`
- `third_party/blink/renderer/core/html/html_anchor_element.h`
- `third_party/blink/renderer/core/html/html_anchor_element.idl`
- `third_party/blink/renderer/core/html/html_area_element.idl`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/actions.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/activation.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/applies.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/changes.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/events.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/manual/prompt-manual.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/new-tab.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/prompt.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/reftests/backdrop-ref.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/reftests/backdrop.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/resources/opened.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/styling-edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/styling.html`
- `third_party/blink/web_tests/wpt_internal/confirm-attribute/submit.html`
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
out/Default/chrome --enable-blink-features=ConfirmAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ConfirmAttribute node tools/run-tests.mjs confirm-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/confirm-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ConfirmAttribute wpt_internal/confirm-attribute
```

## Changes since the last patch

Pseudo-elements for what is in the prompt.

**What changed**

- `::confirm-message`, `::confirm-cancel` and `::confirm-accept` parse, match and can be read with `getComputedStyle()`, like `::confirm`. They inherit from `::confirm`.
- The prompt's layout is in html.css: `::confirm` is a grid, with no extra box around the buttons. The prompt's text is start-aligned; before, it took a button's centered text.
- If the page hides Cancel, focus starts on the prompt, not on the confirm button. If the message scrolls, focus still starts on Cancel.

**Tests**

- New subtests in `styling-edge-cases.html`; `styling.html` is the proposal's new version.

**Before that**

Event handler attributes.

**What changed**

- The `onconfirm` and `ondecline` attributes now work on SVG and MathML elements too, as other event handler attributes do. Before, only HTML elements had them. They still do nothing while the feature is off (`HTMLElement::TriggersForAttributeName()`).

**Tests**

- `edge-cases.html` adds a subtest for the event handler attributes on HTML, SVG and MathML elements.
- Chromium's own lists of exposed interfaces and element properties (`web_tests/webexposed/`) have the patch's new names.

**Before that**

Adds the `::confirm` pseudo-element.

**What changed**

- `::confirm` and `::confirm::backdrop` parse and match the open prompt of the element before them, with combinators, `@scope`, shadow trees, `::part()` and `::slotted()` working from where that element is.
- The prompt inherits from the element that asked, and follows its style changes while it's open.
- `getComputedStyle(element, '::confirm')` and `element.animate(…, { pseudoElement: '::confirm' })` reach the open prompt.

**Tests**

- New `wpt_internal/confirm-attribute/styling-edge-cases.html`.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "confirm-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `confirm` attribute](https://github.com/arronei/HTML-Additions/tree/main/confirm-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
