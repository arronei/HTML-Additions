# `application/json` form submission polyfill

A working JavaScript implementation of [JSON Form Submission](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [json-enctype.js](json-enctype.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `application/json` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. Each form shows the JSON it would send. To check a browser's own implementation, open the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="json-enctype.js"></script>

<form method="post" action="/pets" enctype="application/json">
  <input name="name" value="Bender">
  <input type="number" name="age" value="7">
</form>
<!-- submits {"name":"Bender","age":7} -->
```

The script listens on `window`, so forms added later work without any setup.

## Run the tests

JSON is only sent to the page's own origin, and a page opened from disk has none, so serve the repository over HTTP.
From the repository's root:

```sh
python -m http.server 8000
chrome --headless=new --virtual-time-budget=10000 --dump-dom http://localhost:8000/json-enctype/polyfill/test.html | grep -E "PASS|FAIL"
```

All 17 tests pass in Chrome. The tests catch the request with a stand-in for `fetch()` instead of sending it. Without
the script tag, the browser submits each form as `application/x-www-form-urlencoded` and most fail. The test for GET,
dialog, and other enctypes passes either way.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `application/json` keyword, 3 The IDL attributes | the `enctype`, `encoding`, and `formEnctype` accessors |
| 2.2 JSON values of entries, 4.1 Changes to constructing the entry list | `constructTheEntryList`, `entryCount`, `jsonValueOf`, `jsonValues` |
| 2.3 Unchecked checkboxes | `isUncheckedEntry` and the stand-in inputs in `constructTheEntryList` |
| 2.4 Names as paths | `parseAJSONPath` |
| 2.5 The `application/json` encoding algorithm | `applicationJSONEncodingAlgorithm`, `setAJSONValue`, `store`, `fileObject`, `serialize` |
| 2.6 The size of the body | `MOST_GAP_ITEMS`, `BodyTooLarge` |
| 4.2 Changes to the form submission algorithm | `jsonFlag`, `submitAsJSON`, the `submit` listener, and `form.submit()` |
| 4.3 Other origins | `sameOriginAction`, `failTheJSONSubmission` |
| 4.4 Redirects | `mode: 'same-origin'` in `submitAsJSON` |

## Where the polyfill differs from the spec

1. **No navigation.** Script can't navigate with a JSON body, so the polyfill cancels the submit event, sends the
   request with `fetch()`, and writes the response into the target window with `document.write()`. The address bar
   and history don't change, and the back button doesn't return to the form. A response that isn't HTML is shown as
   text. A failed request, including a redirect to another origin, only logs an error.
2. **Submit listeners.** The polyfill decides in a `submit` listener on `window`. A page's own `submit` listener on
   `window` that was added after the polyfill runs after it, so it can't cancel the submission.
3. **JSON values.** Entries in `FormData` can't carry a JSON value, so the polyfill matches each entry to the control
   behind it, by name and order, and gives it a type only if its value is still the control's value. A `formdata`
   listener that removes one entry and adds another with the same value can make a string look like a number.
   Forms with form-associated custom elements submit only strings, with a console warning. `dirname` entries and
   image button coordinates aren't counted, so a control that shares their name can be matched wrongly.
4. **Unchecked checkboxes** with no `value` attribute get their entries from hidden inputs that the polyfill puts
   after them while the entry list is built, and removes at once. Mutation observers see them come and go.
5. **Files** are read whole into memory, as the spec says, but asynchronously, before the request is sent.
6. **The size of the body.** The spec leaves the limit to the implementation. The polyfill refuses a body that would
   need more than a million `null` items for gaps in arrays, and logs a warning.
7. **A new window.** A form whose target is a new window has that window opened before the body is built, so a
   submission that then fails for its size leaves an empty window behind.
8. **Redirects.** The polyfill's request has the mode `same-origin`. That is what keeps a `307` or `308` redirect
   from forwarding the JSON body to another origin, as the spec requires. In that mode `fetch()` fails on every
   redirect to another origin, so a `301`, `302`, or `303` redirect to another origin, which the spec follows as a
   `GET` with no body, fails too. Script can't read where a redirect points, so the polyfill can't follow it itself.
   After a redirect that fails, the target still shows the form's page, not an error.
9. **Content Security Policy.** A form's submission is limited by the page's `form-action` directive. The polyfill's
   `fetch()` is limited by `connect-src` instead, and script can't read a page's policy to apply it, so with the
   polyfill a JSON form is sent even when `form-action` doesn't allow its action.

## Expected failures in the conformance tests

`node tools/run-tests.mjs --polyfill json-enctype` passes 243 of the 252 [conformance tests](../tests/). The other 9
are listed in [expected-failures.json](expected-failures.json), and each one is a difference above. "Limit of script"
means script can't do it; "polyfill gap" means it could, and the polyfill doesn't; "polyfill bug" means it does
something the spec says not to. No test was left out or weakened because the polyfill fails it.

| Test | Subtest | Kind | Difference |
| --- | --- | --- | --- |
| method-and-submitter.https.html | a JSON submission navigates the form's frame to the response | limit of script | 1 |
| redirects.https.html | a 301 redirect to another origin is followed as a GET with no body | limit of script | 8 |
| redirects.https.html | a 302 redirect to another origin is followed as a GET with no body | limit of script | 8 |
| redirects.https.html | a 303 redirect to another origin is followed as a GET with no body | limit of script | 8 |
| other-origins.https.html | a Content Security Policy form-action directive stops a JSON submission, as it stops any other form submission | limit of script | 9 |
| json-values.https.html | an entry that a formdata listener replaces with the same string loses its JSON value | polyfill gap (it could wrap `FormData`'s methods during the event) | 3 |
| json-values.https.html | a form-associated custom element submits strings, and a Number input beside it still submits a number | polyfill gap (it could track what each element passes to `setFormValue()`) | 3 |
| redirects.https.html | a 307 redirect to another origin ends the navigation in a network error | polyfill gap (the body isn't forwarded, but the polyfill could show an error in the target) | 1, 8 |
| redirects.https.html | a 308 redirect to another origin ends the navigation in a network error | polyfill gap (the same) | 1, 8 |

Polyfill bugs: none found.

## Notes for browser engines

- **Entries.** Give the entry struct an optional JSON value, set where "construct the entry list" creates the entry.
  `FormData` never exposes it, and replacing an entry drops it, so no other code needs to know.
- **The `json` flag** is decided once, before the entry list is built, from the enctype and the method. The check of
  the action's origin comes right after it, so a form that can't be submitted fires no `formdata` event.
- **Unchecked checkboxes.** Only "construct the entry list" with the `json` flag makes the `false` entries, so
  `new FormData(form)` and the other encodings never see them.
- **Gaps.** A list can stay sparse until the body is written, so the size check can run before any memory is used.
- **Redirects.** The navigation request needs a flag that makes a 307 or 308 redirect to another origin a network
  error.
