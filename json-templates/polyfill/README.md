# `json`, `template`, `key`, and `bindattrs` attributes polyfill

A working JavaScript implementation of [JSON Templates](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [json-templates.js](json-templates.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `json` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live against the files in [json/](json/). Serve the folder over HTTP to try it. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="json-templates.js"></script>

<template id="tableRow" json="./json/tableData.json">
  <tr><td key="city"></td><td key="state"></td></tr>
</template>

<table>
  <tbody template="tableRow"></tbody>
</table>
```

The script watches the document, so templates and hosts added later work without any setup.

Data can only set the attributes an element lists in `bindattrs`, as in `<a key="link" bindattrs="href">`.

On a page whose Content Security Policy gives scripts a nonce, put that nonce on the polyfill's script tag and on each
template: `<script src="json-templates.js" nonce="…">` and `<template json="…" nonce="…">`. Templates without it fire
`error` and load nothing, and scripts inside a template that don't carry it don't run.

## Run the tests

The tests load their data from `data:` URLs, so they run straight from disk. Open `test.html` in a browser, or run it
headless:

```sh
chrome --headless=new --virtual-time-budget=10000 --dump-dom json-templates/polyfill/test.html | grep -E "PASS|FAIL"
```

All 14 tests pass in Chrome. Without the script tag, all 14 fail.

The [conformance tests](../tests/) run on the polyfill too, from the repository's root:
`node tools/run-tests.mjs --polyfill json-templates`. 252 of 262 pass; the rest are listed
[below](#where-the-polyfill-differs-from-the-spec).

To check a browser's own implementation, open the [native demo (no polyfill)](../demo/). To try the polyfill demo, serve
this folder and open `demo.html`:

```sh
python -m http.server
```

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `jsonData`, `controllers` |
| 2.2 The IDL attribute | `json` getter and setter |
| 2.3 Loading the data | `updateJsonData`, `dataUrl`, `toList` |
| 3.1 The content attribute | `referencedTemplate`, `templateHosts` |
| 2.4 Content Security Policy | `requiredNonce`, `lacksARequiredNonce`, `nonceMayBeStolen` |
| 3.2, 4.2, and 5.2 The IDL attributes | `template`, `templateElement`, `templateKey` getters and setters, `BindAttrsList`, `getTheAttrAssociatedElement` |
| 5.1 The content attribute | `bindableAttributeNames`, `attributeName` |
| 6.1 When to render | `update` and the `MutationObserver` |
| 6.2 Rendering a template | `renderTemplate`, `renderedData` |
| 6.3 Scripts in the copies | `guardScripts` |
| 6.4 Binding values | `bindValue`, `bindText`, `bindAttribute` |

## Where the polyfill differs from the spec

Each difference that fails a conformance test is labelled: **limit of script** (impossible in JavaScript) or **polyfill
gap** (possible, not done). [expected-failures.json](expected-failures.json) lists the 10 subtests, and
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures) names each with its label.

1. **Timing** (polyfill gap). The polyfill learns of changes from a `MutationObserver`, a microtask later. After `json`
   changes, `data` becomes null then, not at once.
2. **Shadow roots** (polyfill gap). Only the document is observed, so a template that is inserted in a shadow tree
   doesn't load, and a host that is inserted there doesn't render by itself. Setting `data`, or a load, renders hosts in
   open shadow trees. Closed ones can't be searched.
3. **Request** (polyfill gap). `fetch()` can't set the request's destination to `json`, so it's left empty. A JSON
   module import would set it, but accepts only JSON types and can't be aborted or repeated.
4. **Attribute names.** The spec skips names that aren't valid attribute local names; the polyfill relies on
   `setAttribute` throwing for them, such as names that contain spaces.
5. **Nonce** (polyfill gap). Script can't read the page's Content Security Policy, so the polyfill takes the nonce from
   its own script tag. If that tag has a nonce, templates need the same one. A policy whose nonce isn't on the
   polyfill's tag goes unnoticed, and so does one that the page delivers after the polyfill has loaded. A policy with
   several nonces accepts only the polyfill's, and a report-only policy blocks templates as if it were enforced.
6. **Stolen nonces** (limit of script). A template whose attributes hold the start of another tag loads nothing, as the
   spec says, but the polyfill can't see that a tag had an attribute twice. Nor can it change which nonces the browser
   accepts on a `<script>`, so a script tag that takes in a `<template nonce>` tag still runs.
7. **Scripts in the copies.** The polyfill inserts them, so the browser's `'strict-dynamic'` would trust them. If the
   page has a policy that blocks inline script, a script in a copy runs only if it has the nonce of the polyfill's tag.
   One that the policy allows by its URL or its hash doesn't run, though the spec lets it. A policy with
   `'strict-dynamic'` that allows event handler attributes through `script-src-attr` goes unnoticed when the polyfill's
   tag has no nonce. Where the page enforces Trusted Types and its `trusted-types` directive limits policy names, it
   must allow `json-templates-polyfill`, or templates that hold scripts don't render.
8. **`bindAttrs`** is a stand-in class, because script can't make a `DOMTokenList` for a new attribute. It has the same
   members and `instanceof DOMTokenList` is true, but indexed access (`bindAttrs[0]`) isn't supported (polyfill gap);
   use `item(0)`.
9. **`data`** copies with `JSON.stringify` and `JSON.parse`, and the getter's copy is made with `structuredClone`.
10. **Events** (limit of script). `load` and `error` come from script, so their `isTrusted` is false.
11. **`templateElement`** (polyfill gap). Setting the content attribute to the empty string with `setAttribute()`, when
    it is empty already, doesn't forget an element that was set through `templateElement`.

If you list the `src` of an `<iframe>` in `bindattrs`, know that it accepts `data:` URLs, whose scripts run in an opaque
origin: see [the ways data can still run script](../tests/REQUIREMENTS.md#ways-data-can-still-run-script).

## Notes for browser engines

- **Loading.** The template owns the request, like `<link rel=stylesheet>` owns its sheet. Abort it when the template
  disconnects or its `json` attribute changes.
- **Rendering.** Clone the template contents once per item, bind by key, then replace the host's children in one
  operation, so there's a single mutation and a single layout.
- **Guards.** Read `bindattrs` from the copy once per element, before binding, and check the list and the guards at
  bind time, on the lowercased attribute name and the parsed value, so they hold no matter how the template was built.
- **Nonce.** Check the template's nonce before creating the request, the way a script's nonce is checked before its
  fetch, so a template that isn't vouched for makes no request at all. Run the check for stolen nonces first, with
  `<template` among its strings, and add that string to the same check for scripts.
- **Scripts in the copies.** Mark every script in a clone, also in its cloned shadow trees, before it is inserted, and
  judge a marked script as parser-inserted. Otherwise `'strict-dynamic'` lets an injected template run any script.
- **Rendering twice.** Keep a reference to the data a host was last rendered from, and skip a queued rendering if the
  template still has the same data.
