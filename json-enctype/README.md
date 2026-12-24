# JSON form submission

**Stage 0: Proposal.** [What the stages mean](../process/)

`enctype="application/json"` makes a form submit its controls as a JSON object, without script:

```html
<form method="post" action="/pets" enctype="application/json">
  <input name="name" value="Bender">
  <input type="number" name="age" value="7">
  <input name="address[city]" value="Paris">
  <input type="checkbox" name="vaccinated" checked>
  <input type="checkbox" name="chipped">
  <input type="checkbox" name="toys[]" value="ball" checked>
</form>
<!-- {"name":"Bender","age":7,"address":{"city":"Paris"},"vaccinated":true,"chipped":false,"toys":["ball"]} -->
```

- Names are paths: `a[b]` is a key, `a[0]` an index, and `a[]` always makes an array. A repeated name becomes an
  array. A name that isn't a valid path is one key.
- Gaps in an array are filled with `null`: `beat[0]` and `beat[2]` make `["a", null, "b"]`. The spec sets no limit
  on indexes; a browser may refuse a body that is too large for it.
- Number and range inputs submit numbers, and an empty one submits `null`. A checkbox without a `value` attribute
  submits `true` when checked and `false` when not. A checkbox with a `value` submits that string when checked and
  nothing when not. Everything else is a string.
- A file is `{"type", "name", "body"}`, with the body in base64.
- JSON is only sent with `POST` to the form's own origin. A JSON form that posts to another origin is not submitted,
  so JSON forms open no new cross-site requests. A browser without support submits
  `application/x-www-form-urlencoded` as today.
- `GET` forms, `new FormData(form)`, and the `formdata` event are unchanged.

It stays close to the W3C's [HTML JSON form submission](https://www.w3.org/TR/html-json-forms/) note of 2015: the
same form gives the same JSON, except that an unchecked checkbox with no `value` submits `false`.
[The spec](spec/index.bs#alt-2014) lists where it says more than the note. An earlier `submitunchecked` attribute,
arrays with gaps as objects, and a fallback for other origins are kept under the spec's Alternate proposals.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior and checks by eye for what script can't see. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../#tests). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=json-enctype), and the [patch file](patch/json-enctype.patch). |

| Demo | Use it to |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill: every check submits a form for real, and a service worker stands in for the server and shows the request. In stock Chromium a red banner says the feature isn't supported; 28 automated checks read NOT SUPPORTED, the 4 checks of behavior the feature mustn't change read UNCHANGED, 3 checks that need a second origin read CAN'T RUN HERE (they run when the page is opened from a local server on `localhost`), and the 5 checks by eye are disabled. |
| [Polyfill demo](polyfill/demo.html) | See the examples working in any browser, on the polyfill. |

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
