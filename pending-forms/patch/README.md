# Try Pending forms in Chromium

This folder holds a Chromium patch that implements [Pending forms](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`pending-forms.patch`](pending-forms.patch) · <a href="pending-forms.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=pending-forms), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 194 of 194 tests |
| Runtime flag | `PendingForms` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 194/194 proposal tests; web_tests: All 19 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 386 tests ran as expected (380 passed, 6 didn't), 4 didn't: 4 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 367 tests ran as expected (361 passed, 6 didn't), 4 didn't: 4 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Lets a form know that its submission is still under way, and block a second one, behind `PendingForms` (implied by HTMLAdditions).

**API**

- `singlesubmit` is parsed with HTML's rules to parse a duration string, and read at each press. `singleSubmit` reflects as a nullable `DOMString`.
- `submitting` is read-only.
- `:submitting` matches the form and the submit button of a pending submission of its form owner.
- `SubmitEvent.waitUntil()` holds the submission until each promise settles.

**The list of pending submissions**

- Each form keeps a list of pending submissions (submitter, hold count, monotonic start) in a lazily created `PendingFormSubmissions` object.
- The list is not cloned, survives removal and reset, and is emptied when the document is destroyed or enters the back/forward cache.

**Submitting**

- The submit algorithm checks `singlesubmit` before user validity, validation and the `submit` event. `form.submit()` skips the check, and `requestSubmit()` and implicit submission don't.
- It starts the pending submission after the `submit` event and before `formdata`, unless the document stopped being fully active. The form is still submitting during `formdata`.
- It releases the navigation hold on every early return:
  - the form removed in `formdata`
  - a dialog
  - a blocked popup or sandboxed target
  - an invalid action URL (with the feature on, the navigation to an error page is skipped, as in HTML)
  - a `javascript:` URL
  - a planned navigation that a later one removes from the task queue

**When a navigation ends**

- The end is learned in the renderer, except for a new tab without an opener (next section).
- A target local frame's client navigation ends in `FrameLoader::ClearClientNavigation`. Every commit, browser drop (204, 205, download, external protocol, CSP refusal), stop and replacement goes through it.
- A navigation that a `navigate` listener intercepted ends when its `NavigateEvent` finishes or aborts. The `NavigateEvent` of a cross-document navigation is deliberately not used.
- A remote (cross-process) target frame is followed with the `DidStartLoading` and `DidStopLoading` broadcasts the browser already sends to proxies.
- A detached target frame ends everything it was watched for.

**New tabs without an opener**

- A `_blank` form opens a tab in another process, which the form's process knows nothing about. The request to open it now carries one end of an empty message pipe (`PendingFormNavigation`).
- The browser keeps that end in the new tab's `NavigationRequest`. When the navigation commits, is dropped (204, 205, download) or is canceled, or the tab is closed, the pipe closes and the form stops submitting. No message is sent, so the page can't tell which it was.
- A blocked popup closes the pipe at once.

**A move to a fragment that a listener intercepts**

- It replaces the form's navigation, as in HTML: the form's navigation is canceled and the form stops submitting. Chromium itself goes on with the older navigation, and still does for navigations that no form waits for.

**Targets hidden from the form**

- When the navigation begins, a target that is hidden from the form releases its hold at once (`#submission-over`).
- A target is hidden when its active document is cross-origin to the form's, it is neither the form's frame nor an ancestor of it, and its parent document isn't same origin with the form's.
- This covers an existing window that shows another origin, and a frame nested in a cross-origin frame.

**An ignored press**

- An ignored user press (not script, not a double click or held key) shows the validation bubble beside the button without moving focus.
- Submit buttons are exposed to accessibility as unavailable while the form blocks.

### Not implemented yet

- A new tab without an opener (`_blank`): on Android, an app can delay the new tab's load. The browser then has no navigation to follow yet, so the form stops submitting at once.
- A form that opened such a tab, was moved to another document and is then submitted again there stops waiting for the first tab.
- Remote (cross-process) target frames that aren't hidden from the form (a cross-origin iframe directly in the form's page): the end is when the browser says the frame stopped loading, so after the new document's load rather than when it became active. If the browser never reports that the frame started loading, the hold is released after 10 seconds so that the form is never blocked for good.
- The message is the validation bubble with a fixed English string, "This form is still being sent.".
  - It is not localized, it is announced the way the validation bubble is (not as a status message), and it is hidden when the form stops blocking, when the time limit passes (limits over a day aren't watched), or when the bubble hides itself.
  - Hiding it when its anchor stops being rendered is left to the validation bubble.
- Accessibility: submit buttons report the disabled restriction while the form blocks. Whether the form is exposed as busy is unchanged (it isn't). No test can check this automatically.
- A button whose type changes during a submission isn't restyled until something else invalidates it (querySelector and matches() are right at once). A custom element with ElementInternals submit behavior never matches :submitting.
- A javascript: action counts as over when the navigation is handed to the frame, not when its script has run.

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
git checkout -b incubator/pending-forms 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/pending-forms.patch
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
- `content/browser/renderer_host/navigation_request.h`
- `content/browser/renderer_host/render_frame_host_impl.cc`
- `content/common/frame.mojom`
- `content/renderer/render_frame_impl.cc`
- `third_party/blink/public/mojom/BUILD.gn`
- `third_party/blink/public/mojom/forms/pending_form_navigation.mojom`
- `third_party/blink/public/web/web_local_frame.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/frame/frame.cc`
- `third_party/blink/renderer/core/frame/remote_frame.cc`
- `third_party/blink/renderer/core/frame/web_local_frame_impl.cc`
- `third_party/blink/renderer/core/frame/web_local_frame_impl.h`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.idl`
- `third_party/blink/renderer/core/html/forms/listed_element.cc`
- `third_party/blink/renderer/core/html/forms/pending_form_submissions.cc`
- `third_party/blink/renderer/core/html/forms/pending_form_submissions.h`
- `third_party/blink/renderer/core/html/forms/submit_event.cc`
- `third_party/blink/renderer/core/html/forms/submit_event.h`
- `third_party/blink/renderer/core/html/forms/submit_event.idl`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/loader/form_submission.cc`
- `third_party/blink/renderer/core/loader/form_submission.h`
- `third_party/blink/renderer/core/loader/frame_loader.cc`
- `third_party/blink/renderer/core/navigation_api/navigate_event.cc`
- `third_party/blink/renderer/core/navigation_api/navigation_api.cc`
- `third_party/blink/renderer/core/navigation_api/navigation_api.h`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/pending-forms/README.md`
- `third_party/blink/web_tests/wpt_internal/pending-forms/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/pending-forms/algorithm.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/pending-forms/blocking.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/fully-active.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/idl.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/intercept.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/manual/message-manual.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/manual/over-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/manual/steps.js`
- `third_party/blink/web_tests/wpt_internal/pending-forms/message.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/navigation-over.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/real-navigations.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/refused.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/replaced.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/back.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/form.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/next.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/restored.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/resources/server-sw.js`
- `third_party/blink/web_tests/wpt_internal/pending-forms/selector.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/singlesubmit.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/submitting.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/targets-tab.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/targets.https.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/time-limit-start.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/time-limit.html`
- `third_party/blink/web_tests/wpt_internal/pending-forms/wait-until.html`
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
out/Default/chrome --enable-blink-features=PendingForms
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=PendingForms node tools/run-tests.mjs pending-forms
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/pending-forms/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=PendingForms wpt_internal/pending-forms
```

## Changes since the last patch

Six tests moved to `real-navigations.https.html`, where the tests' own server holds back each response.

- Before, they relied on a slow response, which a web-platform-tests server starts to send at once. Their checks are the same, and so is the patch's code.

**Before that**

A form sent to a new tab stays submitting until the tab has its response, and a move to a fragment that a `navigate` listener takes over ends the submission.

- New tab: the browser now tells the form's page when the new tab's navigation is over, through a message pipe that closes. Before, the form stopped submitting as soon as the tab opened.
- Move to a fragment: the form's navigation that still waits for its response is canceled. Before, it went on, and so did the submission.

**Earlier**

Each form has its own pending submission, also when a second form replaces the first one's navigation.

- When another form's navigation takes the place of a form's own in the same frame, the first form stops submitting in a task of its own, not in the middle of the second form's submission. Before, it stopped while the second form was still being submitted, so its `submitting` state was gone too early.
- A form that submits again itself still ends its earlier submission at once.

**Earlier**

Follows HTML-Additions 58d37b9.

- A form whose document has no frame now meets only the second condition of "hidden from the form" (not the form's navigable or an ancestor).
- The target's origin and its parent document's origin are still compared with the form document's origin, which a frameless document keeps from the context that created it.
- So a same-origin target is still followed.
- Before, a frameless form counted as hidden whatever the target.
- Added the new `targets-tab.https.html` subtest for a form moved into a document with no navigable.

**Earlier**

- When its navigation begins, a form stops submitting at once if the target is hidden from the form (aae2319).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "pending-forms patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Pending forms](https://github.com/arronei/HTML-Additions/tree/main/pending-forms) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
