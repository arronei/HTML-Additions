# Try The `autosave` attribute in Chromium

This folder holds a Chromium patch that implements [The `autosave` attribute](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`autosave-attribute.patch`](autosave-attribute.patch) · <a href="autosave-attribute.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=autosave-attribute), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | Verified 2026-12-29: it applied, built, and passed 199 of 199 tests |
| Runtime flag | `AutosaveAttribute` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 199/199 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 14 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 302 tests ran as expected, 4 didn't: 3 of them also fail without the feature. The wpt_internal/autosave-attribute folder was rerun on its own with HTML main's test files (resources/frame.js fixed); the C++ is the same as the build's. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 289 tests ran as expected, 3 didn't: 3 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `autosave` attribute on `<form>`, which keeps a draft of what the user entered and restores it later.

**API**

- `HTMLFormElement.autosave` reflects the attribute, and `HTMLFormElement.clearDraft()` clears the draft.
- `onrestore` is on `GlobalEventHandlers`, as an event handler IDL and content attribute on every element, documents and windows.

**What is saved**

- Changed controls with a non-empty name: text-like, date and time, number, range, color, checkbox and radio inputs, textareas and selects.
- Controls with `autocomplete` of `off`, `current-password`, `new-password`, `one-time-code` or a `cc-` field are left out, with `off` inherited from the form.
- Each entry keeps the control's saved value and its page value: the `checked` attribute, the values of options with a `selected` attribute, the textarea's child text content, or the `value` attribute.

**Where and when it is saved**

- Drafts are in a store in the browser process, one for each storage key. In it they are keyed by the attribute's value. For an empty value the key is the page URL without query and fragment, and the form's position.
- Changes made after the form's draft had its chance to be restored mark the form pending and save it in a microtask. Saving keeps the form's waiting entries that no control has claimed.
- Opaque origins never save or restore.

**Restoring**

- Drafts are restored without asking the user, once per form: just before `DOMContentLoaded` for parsed forms, and in the post-connection steps for forms inserted later.
- A cancelable, bubbling `restore` event fires first. If it isn't canceled, the draft's entries become the form's waiting entries.
- Each entry that finds its control leaves them and is restored, unless the control is already changed or its page value differs from the entry's.
- Restoring sets values, checkedness and selectedness, marks the controls dirty and `:user-valid`, then fires `input` and `change` at each restored control.
- A control that later joins the form (its form owner becomes the form, or it gains a name) queues a DOM manipulation task that restores the waiting entries the same way, with no second `restore` event.

**Clearing**

- Reset, `clearDraft()`, a dialog or non-HTTP submission, and an HTTP(S) submission whose navigation commits with a 2xx or 3xx status clear the draft and the waiting entries. A 4xx or 5xx response keeps it.
- Drafts older than a week are dropped.

### Not implemented yet

- Drafts live in the browser process's memory, by storage key: they survive a reload, a closed tab and a renderer that exits or crashes, but not the browser exiting. The spec keeps them with local storage.
- One site's drafts can take 10 MB, and all sites' drafts 100 MB, where the oldest go first. A draft that doesn't fit isn't saved, and the one before it is removed.
- Deleting a single site's data in Chrome's settings doesn't clear its drafts, and a site that has only drafts isn't listed there. Clearing browsing data and `Clear-Site-Data` do clear them.
- Drafts are saved even where the user has blocked site data.
- The browser process offers the draft store to every document, also with the feature off. Without the feature no page uses it.
- Saving happens in a microtask after each change instead of within a second and on unload; there is no separate save in the unloading document cleanup steps.
- A change made before a form's restore point (while the page is still loading) marks nothing pending, so it is saved only with the next change after restore. A form whose autosave attribute is added after it was inserted saves nothing until it is inserted again.
- Submission clearing is tracked per frame (by its DevTools frame token) in the submitting renderer: a submission whose navigation commits in another renderer process (a cross-site target) never clears the draft, and a submission whose navigation is canceled leaves a pending clear that the frame's next committed navigation acts on.
- The onrestore content attribute is ignored with the feature off on HTML elements; on SVG and MathML elements it isn't checked separately.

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
git checkout -b incubator/autosave-attribute 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/autosave-attribute.patch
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
- `content/browser/BUILD.gn`
- `content/browser/autosave/autosave_draft_store_impl.cc`
- `content/browser/autosave/autosave_draft_store_impl.h`
- `content/browser/browser_interface_binders.cc`
- `content/browser/mojo_binder_policy_map_impl.cc`
- `content/browser/storage_partition_impl.cc`
- `content/browser/storage_partition_impl.h`
- `third_party/blink/public/mojom/BUILD.gn`
- `third_party/blink/public/mojom/forms/autosave_draft_store.mojom`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/document.h`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/global_event_handlers.idl`
- `third_party/blink/renderer/core/events/event_type_names.json5`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/form_autosave.cc`
- `third_party/blink/renderer/core/html/forms/form_autosave.h`
- `third_party/blink/renderer/core/html/forms/form_controller.cc`
- `third_party/blink/renderer/core/html/forms/form_controller.h`
- `third_party/blink/renderer/core/html/forms/html_form_control_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_control_element_with_state.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.idl`
- `third_party/blink/renderer/core/html/forms/html_input_element.cc`
- `third_party/blink/renderer/core/html/forms/html_input_element.h`
- `third_party/blink/renderer/core/html/forms/html_option_element.cc`
- `third_party/blink/renderer/core/html/forms/html_option_element.h`
- `third_party/blink/renderer/core/html/forms/html_select_element.cc`
- `third_party/blink/renderer/core/html/forms/html_text_area_element.cc`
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
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/history-page.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/page.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/resources/submitted.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore-timing.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore-values.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/restore.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/saving.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/session-history.html`
- `third_party/blink/web_tests/wpt_internal/autosave-attribute/shadow-trees.html`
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

Drafts are kept in the browser process.

**What changed**

- Drafts lived in the memory of the page's own renderer process, so they were lost when that process ended, and another process with the same site had drafts of its own. One of the proposal's tests (`keys.html`, "pages of another origin have a draft store of their own") failed for that reason.
- They are now in a draft store in each storage partition (`content/browser/autosave/`), by storage key. A page reaches it through a new interface (`autosave_draft_store.mojom`) and gets only its own storage key's drafts.
- Clearing browsing data, or a `Clear-Site-Data` header for storage, clears drafts too.
- Drafts older than a week are removed there. One site's drafts can take 10 MB, and all sites' drafts 100 MB.

**Before that**

Updated to the 2026-12-22 spec and its current tests.

**What changed**

- Updated to the 2026-12-22 spec (f2fd453):
  - Draft entries keep each control's page value, and a control whose page value changed since the draft was saved keeps the page's value.
  - The restored draft's entries wait on the form, a control that joins later (form owner or name) takes its entry in a queued task, and saving keeps entries no control has claimed.
  - Reset and `clearDraft()` empty the waiting entries.
  - onrestore is on `GlobalEventHandlers` (`event_target.h`, `global_event_handlers.idl`, the onrestore content attribute).
- Rechecked against 0a38b47 (tests only: controls that already have the saved value, values set by script before restore, the page value before sanitizing, dropped entries not saved again, open tabs left alone, onrestore on SVG, MathML, Document and Window, and more late-control cases): the code already does each, so only the `wpt_internal` copy was resynced.

**Tests**

- The `wpt_internal` copy is resynced with the proposal's current tests (the requirement-by-requirement set from e74a133 plus `late-controls.html` and `stale.html`), and `edge-cases.html` adds tests for late controls, stale late controls, reset, waiting entries after `clearDraft()`, a stale multiple select and the onrestore content attribute.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "autosave-attribute patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `autosave` attribute](https://github.com/arronei/HTML-Additions/tree/main/autosave-attribute) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
