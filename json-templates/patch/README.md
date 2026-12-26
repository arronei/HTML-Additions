# Try JSON templates in Chromium

This folder holds a Chromium patch that implements [JSON templates](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`json-templates.patch`](json-templates.patch) · <a href="json-templates.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=json-templates), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Latest run 2026-12-26 on Chromium dc3b9634bb:** didn't pass memory, review; see the results page. |
| Runtime flag | `JsonTemplates` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: Couldn't run: no test results | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 308 tests ran as expected, 20 didn't: New failures: wpt_internal/json-templates/shadow-and-documents.html, wpt_internal/json-templates/idl-details.html, wpt_internal/json-templates/security.html, wpt_internal/json-templates/request.https.html, wpt_internal/json-templates/template-for.html, wpt_internal/json-templates/binding.html, wpt_internal/json-templates/data-and-reload.html, wpt_internal/json-templates/idl.html, wpt_internal/json-templates/loading.html, wpt_internal/json-templates/edge-cases.html, wpt_internal/json-templates/csp-policies.html, wpt_internal/json-templates/csp.html, wpt_internal/json-templates/binding-values.html, wpt_internal/json-templates/loading-details.html, wpt_internal/json-templates/when-to-render.html, wpt_internal/json-templates/accessibility.html, wpt_internal/json-templates/csp-headers.html, wpt_internal/json-templates/rendering.html, wpt_internal/json-templates/interactions.html, wpt_internal/json-templates/in-flight.https.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 308 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Not passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds JSON data binding to `<template>`: a template loads or is given JSON, and the elements that name it are filled from it, all gated on `JsonTemplates`.

**API**

- `<template>` gets the `json` attribute, the `data` attribute and `reload()`. HTML elements get `template`, `templateElement`, `key` and `bindAttrs`.
- `json` reflects as a URL, `template` and `key` as strings, and `templateElement` as an element reference.
- `bindAttrs` is a `[SameObject, PutForwards=value]` `DOMTokenList` with no supported tokens.

**When data loads**

- A template updates its JSON data when, with `json`, it becomes browsing-context connected (connected in a document with a frame), when `json` is set, changed or removed, or when `reload()` is called.
- It aborts the fetch in progress and forgets its data at once.
- An empty or unparsable URL, or a template that lacks a required nonce, fires `error` from a task with no request.

**Fetching**

- The URL is fetched with a `ThreadableLoader` from a task: destination `json`, request context JSON so `connect-src` applies, CORS mode, same-origin credentials, and the document as client.
- The body is decoded as UTF-8 with replacement (skipping a byte order mark) and parsed with `JSON.parse()`'s grammar. A non-list value is a list of one.
- Every host is then rendered and `load` fires.
- A network, CORS or CSP failure, a status outside 200-299 or a body that isn't JSON fires `error`.

**The `data` attribute**

- Setting it copies the value through `JSON.stringify`, aborts the fetch, and renders every host at once, also in trees that aren't connected. It rethrows, and throws a `TypeError` for a value with no JSON form.
- `null` and `undefined` clear it.
- The getter returns a JSON-compatible array, the same object each time for one realm until the data changes.

**Hosts and rendering**

- Hosts are HTML elements among the shadow-including descendants of the template's root whose referenced template (the attr-associated element of `template`) is the template.
- A host renders from a task when it becomes connected or its `template` attribute is set or changed. A template's hosts render when it becomes connected or its `id` changes.
- A host is skipped when a shadow-including ancestor is a host for the same template, or when its rendered data is already the template's data. So moving a host or its template renders nothing.
- Rendering imports one copy of the contents per object item, marks every HTML and SVG script in the copy (also in its shadow trees) as from a template, binds every keyed element, and replaces the host's children in one mutation.

**Binding**

- Strings, numbers (ECMAScript ToString), booleans and `null` bind as text.
- An object's `#text` binds as text, and its other properties as attributes, only those that `bindattrs` lists (lowercased on HTML elements in HTML documents).
- Attributes are found and set by qualified name. `true` gives the empty string, and `false` or `null` removes the attribute.

**Never bound, even when listed**

- Names starting with `on`, and `srcdoc`, `is`, `nonce`, `http-equiv` and `bindattrs`.
- Any attribute of SVG `animate`, `animateMotion`, `animateTransform` or `set`, of `base`, or of `meta` with `http-equiv` or a `referrer` name (in any ASCII case), and `name` on any `meta`.
- Values whose basic-URL-parser scheme is `javascript`, and invalid attribute local names.
- HTML or SVG `script` elements.

**Content Security Policy**

- Scripts in rendered copies count as parser-inserted, so `'strict-dynamic'` doesn't trust them.
- The nonce check applies when a non-report-only policy's first of `script-src-elem`, `script-src` and `default-src` has nonces.
- A template then fires `error` and requests nothing if its `[[CryptographicNonce]]` (not white-space-stripped) isn't one of them, or if its tag had a duplicate attribute or an attribute name or value containing `<link`, `<script`, `<style` or `<template`.
- `<template` joins the dangling-markup strings that cancel a script's nonce.

### Not implemented yet

- Not verified by a build. This update rewrote `json_template_loader.{h,cc}` (data lists, the `data` getter and setter, host state, binding guards, the nonce check) and changed `ScriptLoader::IsParserInsertedForCSP()`, `ContentSecurityPolicy::ContainsDanglingMarkupSignal()`, the HTMLElement attribute and insertion hooks and the IDL; all were checked by reading only.
- `data` setter: a value that nests deeper than Blink's JSON parser allows (1000 levels) throws a TypeError; the spec's parse can't fail there.
- Property order follows the JSON text. JSON.parse() puts integer-like keys ("0", "1") first; binding order differs from the spec's only for such keys.
- A template whose contents were taken by a declarative shadow root (`shadowrootmode` while parsing) never renders.
- A template's hosts render when it becomes connected or its `id` changes only if it has data at that moment (a template without data would render nothing; data that is set later renders the hosts itself).
- Report-only policies don't report a template that lacks the nonce (an open issue in the spec).
- No use counters, DevTools initiator or Resource Timing initiator type beyond `other`.
- The `data` getter returns the same object only in the main world of the template's own realm; other worlds and realms get a new copy on each read.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/json-templates dc3b9634bb4664b52211370ae928274251ffc280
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
- `third_party/blink/renderer/core/frame/csp/content_security_policy.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/html_element.idl`
- `third_party/blink/renderer/core/html/html_template_element.cc`
- `third_party/blink/renderer/core/html/html_template_element.h`
- `third_party/blink/renderer/core/html/html_template_element.idl`
- `third_party/blink/renderer/core/html/json_template_loader.cc`
- `third_party/blink/renderer/core/html/json_template_loader.h`
- `third_party/blink/renderer/core/script/script_loader.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/json-templates/README.md`
- `third_party/blink/web_tests/wpt_internal/json-templates/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/json-templates/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/binding-values.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/binding.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/csp-headers.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/csp-policies.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/csp.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/data-and-reload.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/idl-details.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/idl.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/in-flight.https.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/interactions.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/loading-details.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/loading.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/rendering.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/request.https.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/csp-frame.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/invalid.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/rows.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/styled.json`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/sw/control.js`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/sw/host-windows-1252.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/sw/host.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/resources/sw/worker.js`
- `third_party/blink/web_tests/wpt_internal/json-templates/security.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/shadow-and-documents.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/template-for.html`
- `third_party/blink/web_tests/wpt_internal/json-templates/when-to-render.html`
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

Third patch (2026-12-23), brought up to the reviewed spec and tests (HTML-Additions 80da4a3, 251 subtests).

- Text binds from `#text`, not `content`, which is now an ordinary attribute.
- New:
  - `data` (getter and setter, copied through JSON) and `reload()`.
  - Each host's rendered data, so a host that already shows the template's data isn't rendered again, also when it or its template moves.
  - `bindAttrs` is now a `DOMTokenList`.
- Security:
  - `is`, `nonce` and `http-equiv` are refused, and SVG animation elements, `base`, and `meta` with `http-equiv` take no attributes.
  - Attributes are found and set by qualified name (so `xlink:href` changes in place), and `false`/`null` remove only listed, unguarded names.
  - The `javascript:` check now follows the basic URL parser (C0/space trimming, tab and newline removal) instead of KURL validity.
  - Scripts in rendered copies, also in their shadow trees, count as parser-inserted for CSP.
  - Templates get the stolen-nonce check (duplicate attributes, `<link`/`<script`/`<style`/`<template` in attributes).
  - `<template` cancels script nonces too.
  - The nonce is no longer white-space-stripped.
- Hosts are found across shadow trees (shadow-including descendants of the template's root, in shadow-including order), the ancestor check is shadow-including, and only HTML elements are hosts.
- Loading needs a browsing context (a template in a DOMParser document loads nothing and fires nothing).
- The empty-URL, URL and nonce checks run when the data is updated, and an empty `json` fires `error` with no request.
- JSON that is only null, a string, a number or a boolean is a list of one, which fires `load` and empties the hosts.
- The body is decoded as lenient UTF-8 with the byte order mark skipped.
- A host's children are replaced in one mutation.
- The data stays null until the task that renders and fires `load`.
- A template without `json` keeps its data when moved or removed, and inserting a template with data renders its hosts; removing the `template` attribute no longer queues a render.
- The `HTMLTemplateElement::AttributeChanged()` override is gone (the hook is in `HTMLElement::AttributeChanged()`, so stacked patches don't collide).
- The request now uses the main world's CSP and the initiator type `other`.
- Resynced `wpt_internal` with all 19 test files, `REQUIREMENTS.md`, `baseline-passes.json`, the manual page and resources (`csp-frame.html`, sw/); `edge-cases.html` uses `#text` and covers realms for `data`, a script in a copy that sets `data`, two `reload()` calls, `bindAttrs` following its attribute, `data` aborting a load, and characters the URL parser doesn't strip.

**Review follow-up (2026-12-23)**

- The URL value is converted with `ToString()` before `CompleteURL()`.
- The Trusted Types backstop applies only when the page requires Trusted Types, since the spec allows binding `<embed src>` and `<object data>`.
- The `data` getter keeps a copy only for the main world of the template's own realm (stable `t.data === t.data` there, even across isolated-world reads), and every other world or realm gets a new copy that nothing keeps, so reading `data` from another frame no longer keeps that frame's realm alive.
- The commit message describes the current design.

**Spec update (4917da4, 255 subtests)**

- The guarded names (starting with `on`, and `srcdoc`, `is`, `nonce`, `http-equiv`, `bindattrs`) are now compared ASCII-lowercased on every element and in every document, while the name that is set keeps its case.
- The Trusted Types backstop is gone, because binding needs no Trusted Types check (the spec's guards already refuse everything Trusted Types guards), so binding never runs a default policy, reports no violation, and never refuses `<embed src>` or `<object data>`.
- Resynced `security.html`, `shadow-and-documents.html`, `csp-policies.html`, `README.md` and `REQUIREMENTS.md`.

**Spec update (5d98647, 260 subtests)**

- Bind text has a new step 1.
- An HTML `style`, `noscript`, `xmp`, `iframe`, `noembed`, `noframes` or `plaintext` element keeps its own text when the value (a plain string or `#text`) has `<` followed by an ASCII letter, `!`, `/` or `?`, so text from data can't become markup when the page serializes the copies and parses them again.
- SVG `style` and `textarea` still take any text.
- This replaces the mutation-XSS gap.
- Resynced `security.html`, `binding-values.html` and the test docs.

**Spec update (8b44a9e, 262 subtests)**

- Step 5 of bind an attribute now also refuses `name` on every HTML `meta` element, and every attribute on a `meta` whose own `name` is `referrer` in any ASCII case, beside the existing `http-equiv` check; it runs before `false`/`null`, so data can't remove those attributes either.
- Other `meta` elements still take `content`, `itemprop` and other listed attributes.
- This replaces the meta gap.
- Resynced `security.html` (a plain meta now takes content but no name; new subtest for naming a meta and the referrer meta), `README.md` and `REQUIREMENTS.md`.

**Meta rule from f72b065**

- Data can't change a meta that has any name attribute (even empty), replacing the referrer-only rule; `security.html` re-synced.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "json-templates patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [JSON templates](https://github.com/arronei/HTML-Additions/tree/main/json-templates) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
