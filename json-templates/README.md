# JSON templates

**Stage 0: Proposal.** [What the stages mean](../process/)

The `json` attribute on a `<template>` element loads JSON data. The `template` attribute on any element renders that
template into it, once for each item in the data. Each element in the template with a `key` attribute receives the
item's property with the same name, and its `bindattrs` attribute lists the attributes that data may set on it:

```html
<template id="cityRow" json="./json/cities.json">
  <tr>
    <td key="city"></td>
    <td><a key="link" bindattrs="href"></a></td>
    <td><img key="photo" bindattrs="src alt"></td>
  </tr>
</template>

<table>
  <tbody template="cityRow">
    <tr><td colspan="3">Loading…</td></tr>
  </tbody>
</table>
```

```json
[
  {
    "city":  "Seattle",
    "link":  { "href": "/wa/seattle", "#text": "Details" },
    "photo": { "src": "seattle.jpg", "alt": "Seattle skyline" }
  }
]
```

- A string value becomes the element's text. An object value sets attributes, and its `#text` property sets the text.
- Data can only set or remove the attributes that the element lists in `bindattrs`. Without it, data sets text only.
- `true` adds an attribute with an empty value, and `false` or `null` removes it, which suits `required` or `selected`.
- Data can't add behavior: `on*` attributes, `srcdoc`, `is`, `nonce`, `javascript:` URLs, `<script>` elements, and the
  SVG animation elements are never bound, even when listed.
- Content Security Policy applies: `connect-src` governs the request, a bound `style` attribute counts as inline style,
  and when the policy gives scripts a nonce, a template needs that `nonce` too or it loads nothing.
- Keys don't need to be unique, and copies keep them, so `[key="city"]` selects the rendered cells.
- The host's original contents stay until the data loads, and stay if it fails. Browsers without support show them too.
- Values are inserted as text, never as markup.
- A JSON array renders one copy per object. A single object renders one copy.
- The template fires `load` when rendering finishes and `error` if the data can't be loaded or parsed.
- `templateElement` sets the template from script, like `commandForElement`, so the template needs no ID.
- `template.reload()` fetches the data again, and `template.data = [...]` renders data the page already has.
  `element.bindAttrs` is a token list, like `classList`.
- The page's `load` event doesn't wait for template data.
- Kept for later, in the spec's "For later" section: lists inside an item (nested templates) and rendering one part of
  the file.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, a live demo, tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format. See [Tests](../#tests). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
