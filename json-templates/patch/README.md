# Try JSON templates in Chromium

This folder holds a Chromium patch that implements [JSON templates](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`json-templates.patch`](json-templates.patch) · <a href="json-templates.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=json-templates), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `JsonTemplates` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: Couldn't run: no test results | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Not passed: New network fetch from markup: the json URL is fetched with a ThreadableLoader in CORS mode with same-origin credentials, so cross-origin data needs CORS approval and is subject to CSP connect checks via the JSON request context; fetches happen without script, which is new for a template attribute. Untrusted JSON is parsed with Blink's existing JSONParser (depth-limited) in the renderer and copied into the DOM only as text or attribute values through setTextContent and SetAttributeWithoutValidation; no markup parsing. Behavior-adding inputs are filtered: attribute names starting with "on" (after ASCII lowercasing on HTML elements, and case-sensitively otherwise), srcdoc, values that parse as javascript: URLs, invalid attribute names, and HTML/SVG script elements. SetAttributeWithoutValidation bypasses Trusted Types checks; the excluded names cover the Trusted Types sinks for attributes known to me (event handlers, iframe srcdoc, script src), but other TT-sensitive attributes (for example embed/object URLs) are not checked, hence ok:false. Rendering runs in posted tasks and clones the JSON data before running custom element constructors, so script that changes the data mid-render can't free it under the loop; the loader and template are GC-traced, and stale loads are dropped by a generation counter. No new IPC. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `json` attribute on `<template>` and the `template`, `templateElement` and `key` attributes on HTML elements. When a template with `json` becomes connected, or its `json` changes, it fetches the URL from a task (destination `json`, CORS mode, same-origin credentials) with a ThreadableLoader, parses the body as JSON, and keeps the result as its data (a non-list value is a list of one); then, in a task, it renders every host in its tree and fires `load`. A bad URL, a network or CORS failure, a non-2xx status or invalid JSON fires `error` from a task, and hosts keep their fallback. Disconnecting the template or changing `json` cancels the load and forgets the data. A host renders (from a DOM manipulation task) when it becomes connected, when its `template` attribute changes, and when a template's `id` changes: it finds its referenced template through the attr-associated element, skips rendering if an ancestor renders the same template, imports one copy of the template contents per object item, binds every `key`ed element (strings, numbers in ECMAScript form, booleans and null as text; object properties as attributes, only those that the element's `bindattrs` lists (read once, lowercased on HTML elements), with `content` as text; `true` adds an empty attribute and `false`/`null` remove it), and replaces the host's children. Event handler attributes, `srcdoc`, `bindattrs` itself, `javascript:` URLs, invalid attribute names and HTML or SVG `script` elements are never bound. `json` reflects as a URL; `template` and `key` reflect as strings; `templateElement` reflects `template` as an element reference. The fetch is subject to `connect-src`, and when the document's policy has a nonce in its script-src-elem, script-src or default-src directive, a template without that nonce fires `error` and loads nothing. `bindAttrs` reflects `bindattrs`.

### Not implemented yet

- Template hosts are searched only in the template's own tree: a host in a shadow tree that reaches an outer template through `templateElement` isn't rendered when the data loads or the template's id changes (it still renders when it is connected or its attribute changes).
- Documents without an execution context (for example from `DOMParser`) don't load data, and fire no event.
- The body is decoded as strict UTF-8 (invalid bytes make the load fail), and a UTF-8 byte order mark isn't stripped before parsing.
- Replacing a host's children uses RemoveChildren plus AppendChild, so mutation observers see two records rather than one replace-all.
- No use counters, DevTools initiator info or Resource Timing initiator type beyond what ThreadableLoader records.
- Not verified by a build: the new `json_template_loader.{h,cc}` (ThreadableLoader client, JSON parsing and DOM binding) was checked by reading only, as were the generated bindings for the `templateElement` element reflection.
- The nonce check reads the policies of the document's execution context when the fetch starts; a policy added later (by a later meta element) applies only to later loads.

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
git checkout -b incubator/json-templates 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/json-templates.patch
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
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/html_template_element.cc`
- `third_party/blink/renderer/core/html/html_template_element.h`
- `third_party/blink/renderer/core/html/html_template_element.idl`
- `third_party/blink/renderer/core/html/json_template_loader.cc`
- `third_party/blink/renderer/core/html/json_template_loader.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/json-templates/README.md`
- `third_party/blink/web_tests/wpt_internal/json-templates/binding.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/csp.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/idl.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/loading.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/rendering.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/invalid.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/rows.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/styled.json`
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
out/Default/chrome --enable-blink-features=JsonTemplates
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=JsonTemplates node tools/run-tests.mjs json-templates
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/json-templates/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=JsonTemplates wpt_internal/json-templates
```

## Changes since the last patch

Second patch (2026-12-17): the proposal test run hung. Reading the tests and the patch found no test waiting on an event the patch never fires (every wait in the tests has a timeout) and nothing that delays the document's load event. The one risky path was the fetch starting synchronously inside InsertedInto(), RemovedFrom() and attribute changes, where a synchronous CSP or loader failure runs in the middle of a DOM mutation; the fetch now starts from a task. The patch also added HTMLTemplateElement::InsertedInto(), which tooltip-template adds too (known-mistakes.md): the hook now lives in HTMLElement::InsertedInto(). The spec's new `bindattrs` allowlist (with the `bindAttrs` IDL attribute) and the nonce rule for templates are implemented. Resynced wpt_internal with the proposal's tests (binding.html, the new csp.html, idl.html, README.md, resources/styled.json); the patch's own edge-cases.html now lists bindattrs where it binds attributes, and covers changing bindattrs in the template content and several json changes in one task.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "json-templates patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
