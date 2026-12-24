# Try The `autosave` attribute in Chromium

This folder holds a Chromium patch that implements [The `autosave` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`autosave-attribute.patch`](autosave-attribute.patch) · <a href="autosave-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=autosave-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-18: it applied, built, and passed 39 of 39 tests |
| Runtime flag | `AutosaveAttribute` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 39/39 proposal tests; web_tests: All 5 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC and nothing cross-origin: drafts are kept in a renderer-local map keyed by the document's serialized origin, and opaque origins have no store, so a page reads only drafts its own origin saved in the same renderer process. No untrusted input is parsed in C++ beyond attribute strings handled with WTF String helpers (no raw buffers or indexing). GC objects are held in Member/HeapVector/HeapHashMap locals, and the save microtask holds the form with WrapWeakPersistent. Script runs only where the spec fires events: the restore, input and change events, dispatched just before DOMContentLoaded and from DidNotifySubtreeInsertionsToDocument, never during style or layout; the restore loop works on copies of the draft entries and the control list. Drafts persist in memory until the renderer exits, which on a shared profile matches the spec's shared-device note. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the autosave content attribute on <form>, reflected by HTMLFormElement.autosave, HTMLFormElement.clearDraft(), and onrestore on GlobalEventHandlers (an event handler IDL and content attribute on every element, documents and windows). A form with the attribute keeps a draft of its changed, saveable controls (text-like, date and time, number, range, color, checkbox and radio inputs, textareas and selects with a non-empty name, excluding autocomplete off, current-password, new-password, one-time-code and cc- fields, with off inherited from the form), keyed by the attribute's value, or by the page URL without query and fragment and the form's position for an empty value, in a per-origin draft store. Each draft entry keeps the control's saved value and its page value (the checked attribute, the values of options with a selected attribute, the textarea's child text content, or the value attribute). Changes made after the form's draft had its chance to be restored mark the form pending and save it in a microtask; saving keeps the form's waiting entries that no control has claimed. Drafts are restored without asking the user, just before DOMContentLoaded for parsed forms and in the post-connection steps for forms inserted later, once per form: a cancelable, bubbling restore event fires first; if it isn't canceled, the draft's entries become the form's waiting entries, and each entry that finds its control leaves them and is restored unless the control is already changed or its page value differs from the entry's (values, checkedness and selectedness are set, marking the controls dirty and :user-valid, then input and change fire at each restored control). A control that later joins the form (its form owner becomes the form, or it gains a name) queues a DOM manipulation task that restores the waiting entries the same way, with no second restore event. Drafts older than a week are dropped. Reset, clearDraft(), a dialog or non-HTTP submission, and an HTTP(S) submission whose navigation commits with a 2xx or 3xx status clear the draft and the waiting entries; a 4xx or 5xx response keeps it. Opaque origins never save or restore.

### Not implemented yet

- Drafts live in the renderer process's memory, keyed by origin: they don't survive the renderer exiting or crashing, aren't shared between renderer processes, aren't partitioned by top-level site (storage key), aren't cleared with site data or Clear-Site-Data, and aren't kept memory-only in a special way for private browsing (they are memory-only anyway).
- No limit on the size or number of drafts; expired drafts are only removed when a form tries to restore them.
- Saving happens in a microtask after each change instead of within a second and on unload; there is no separate save in the unloading document cleanup steps.
- A change made before a form's restore point (while the page is still loading) marks nothing pending, so it is saved only with the next change after restore. A form whose autosave attribute is added after it was inserted saves nothing until it is inserted again.
- Submission clearing is tracked per frame (by its DevTools frame token) in the submitting renderer: a submission whose navigation commits in another renderer process (a cross-site target) never clears the draft, and a submission whose navigation is canceled leaves a pending clear that the frame's next committed navigation acts on.
- The onrestore content attribute is ignored with the feature off on HTML elements; on SVG and MathML elements it isn't checked separately.
- Not verified by building: the patch was written without a compiler.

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
git checkout -b incubator/autosave-attribute 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/autosave-attribute.patch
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
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/form_autosave.cc`
- `third_party/blink/renderer/core/html/forms/form_autosave.h`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.idl`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_option_element.h`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.h`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/loader/document_loader.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/README.md`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/clearing.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/exclusions.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/idl.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/keys.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/late-controls.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/manual/persistence-manual.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/recommendations.optional.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/embed.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/form-page.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/frame.js`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/page.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/submitted.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore-timing.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore-values.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/saving.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/stale.html`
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
out/Default/chrome --enable-blink-features=AutosaveAttribute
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=AutosaveAttribute node tools/run-tests.mjs autosave-attribute
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/autosave-attribute/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=AutosaveAttribute wpt_internal/autosave-attribute
```

## Changes since the last patch

Updated to the 2026-12-22 spec (f2fd453): draft entries keep each control's page value, and a control whose page value changed since the draft was saved keeps the page's value; the restored draft's entries wait on the form, a control that joins later (form owner or name) takes its entry in a queued task, and saving keeps entries no control has claimed; reset and clearDraft() empty the waiting entries; onrestore is on GlobalEventHandlers (event_target.h, global_event_handlers.idl, the onrestore content attribute). The wpt_internal copy is resynced with the proposal's current tests (the requirement-by-requirement set from e74a133 plus late-controls.html and stale.html), and edge-cases.html adds tests for late controls, stale late controls, reset, waiting entries after clearDraft(), a stale multiple select and the onrestore content attribute. Rechecked against 0a38b47 (tests only: controls that already have the saved value, values set by script before restore, the page value before sanitizing, dropped entries not saved again, open tabs left alone, onrestore on SVG, MathML, Document and Window, and more late-control cases): the code already does each, so only the wpt_internal copy was resynced.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "autosave-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
