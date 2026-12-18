# `json`, `template`, `key`, and `bindattrs` attributes polyfill

A working JavaScript implementation of [JSON Templates](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [json-templates.js](json-templates.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `json` natively. |
| [demo.html](demo.html) | The spec's examples, running live against the files in [json/](json/). Serve the folder over HTTP to try it. |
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
`error` and load nothing.

## Run the tests

The tests load their data from `data:` URLs, so they run straight from disk. Open `test.html` in a browser, or run it
headless:

```sh
chrome --headless=new --virtual-time-budget=10000 --dump-dom json-templates/polyfill/test.html | grep -E "PASS|FAIL"
```

All 11 tests pass in Chrome. Without the script tag, all 11 fail.

To try the demo, serve this folder and open `demo.html`:

```sh
python -m http.server
```

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `jsonData`, `controllers` |
| 2.2 The IDL attribute | `json` getter and setter |
| 2.3 Loading the data | `updateJsonData` |
| 3.1 The content attribute | `referencedTemplate`, `templateHosts` |
| 2.4 Content Security Policy | `requiredNonce`, `lacksARequiredNonce` |
| 3.2, 4.2, and 5.2 The IDL attributes | `template`, `templateElement`, `key` getters and setters, `BindAttrsList`, `getTheAttrAssociatedElement` |
| 5.1 The content attribute | `bindableAttributeNames` |
| 6.1 When to render | `connected` and the `MutationObserver` |
| 6.2 Rendering a template | `renderTemplate` |
| 6.3 Binding values | `bindValue`, `bindText`, `bindAttribute` |

## Where the polyfill differs from the spec

1. **Timing.** The spec queues a task to render; the polyfill renders from a `MutationObserver` callback, which runs
   as a microtask. Scripts that check the DOM synchronously after inserting a host see the same thing either way.
2. **Shadow roots.** Only the document is observed. Templates and hosts inside shadow roots aren't picked up.
3. **Request.** `fetch()` can't set the request's destination to `json`, so it's left empty.
4. **Attribute names.** The spec skips names that aren't valid attribute local names; the polyfill relies on
   `setAttribute` throwing for them, such as names that contain spaces.
5. **Nonce.** Script can't read the page's Content Security Policy, so the polyfill takes the nonce from its own
   script tag. If that tag has a nonce, templates need the same one. A policy whose nonce isn't on the polyfill's tag
   goes unnoticed, and so does one that the page delivers after the polyfill has loaded.
6. **`bindAttrs`** is a stand-in class, because script can't make a `DOMTokenList` for a new attribute. It has the
   same members and `instanceof DOMTokenList` is true, but indexed access (`bindAttrs[0]`) isn't supported; use
   `item(0)`.
7. **`data`** copies with `JSON.stringify` and `JSON.parse`, and the getter's copy is made with `structuredClone`.

## Notes for browser engines

- **Loading.** The template owns the request, like `<link rel=stylesheet>` owns its sheet. Abort it when the template
  disconnects or its `json` attribute changes.
- **Rendering.** Clone the template contents once per item, bind by key, then replace the host's children in one
  operation, so there's a single mutation and a single layout.
- **Guards.** Read `bindattrs` from the copy once per element, before binding, and check the list and the guards at
  bind time, on the lowercased attribute name and the parsed value, so they hold no matter how the template was built.
- **Nonce.** Check the template's nonce before creating the request, the way a script's nonce is checked before its
  fetch, so a template that isn't vouched for makes no request at all.
