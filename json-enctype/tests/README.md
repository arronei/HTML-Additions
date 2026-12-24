# JSON form submission: tests

Conformance tests for the [JSON form submission spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual, a gap, or untestable. It also lists the changes to subtests that existed before, the
  questions the tests raised about the spec, and the broken implementations the tests were checked against.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline json-enctype`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it: the check submits a form for real and reads the request (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken). What script can't see, such as the console warning, is a check by eye, disabled where the feature is missing. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/fixture.js](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/resources/fixture.js).

Every subtest that checks that something is not sent, is ignored, or is unchanged first shows, in the same subtest,
that the browser submits JSON (`assert_json_supported()`, or the same form submitted as JSON), so it fails in a
browser without the feature. A subtest that expects no request also waits for a later, ordinary form to arrive, and
for another origin first shows that an ordinary form does arrive there, so "nothing arrived" never means "the test
couldn't see it".

| Test | What it checks |
| --- | --- |
| [encoding.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/encoding.https.html) | The JSON body: the introduction's example, paths, repeated names, `[]`, invalid paths, names that clash, `null` for gaps in arrays, numbers, `true`, `false` for unchecked checkboxes with no `value`, files, UTF-8 with any `accept-charset`, and entries that a `formdata` listener changes. |
| [paths.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/paths.https.html) | Names as paths, case by case: the rows of the spec's two tables, every way "parse a JSON path" fails, keys with any character, what is an index and what isn't (`-1`, `1.5`, `1e2`, digits that aren't ASCII), indexes of any size, an index as a key of an object, keys such as `__proto__`, and each step of "set a JSON value". The whole body is compared as text, so the order of keys counts. |
| [json-values.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/json-values.https.html) | Which entries get a JSON value: Number and Range inputs (the control's current, sanitized value; `1e21`, `-0`, more digits than a double), every other input type, `select`, `textarea`, buttons, image buttons, checkboxes with and without a `value` attribute, radio buttons, and the `submitunchecked` attribute of an earlier draft, which does nothing. What the `formdata` event and `new FormData(form)` see, entries a listener adds, replaces, or deletes, form-associated custom elements, and the same form in the other three encodings. |
| [files-and-serialization.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/files-and-serialization.https.html) | Files: the file object, base64 with `+`, `/`, and padding, a file of 100000 bytes, several files with one name, a file and an object or a string for one key, and a `File` or `Blob` from a `formdata` listener. How the body is written: the exact UTF-8 bytes, what is escaped and what isn't, lone surrogates, a windows-1252 document, `_charset_`, and `dirname`. |
| [method-and-submitter.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/method-and-submitter.https.html) | When a submission is JSON: the keyword in any ASCII case and values that are almost the keyword, `formenctype` on each kind of submit button, `formmethod`, every method that isn't POST, `method="dialog"`, `form.submit()`, validation and `formnovalidate`, the order of the `submit` and `formdata` events, navigation to the response, and a form with no action. |
| [submission.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/submission.https.html) | When JSON is sent: `formenctype`, `form.submit()`, `GET` forms, a canceled submit event, and a JSON form that posts to another origin or to a URL that isn't HTTP(S), which is not submitted and fires no `formdata` event. `new FormData(form)` is unchanged. |
| [other-origins.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/other-origins.https.html) | A JSON form whose action is on another origin (another host, the same host with another port, or the other scheme), through `action`, `formaction`, a base URL, or `form.submit()`: nothing is sent, the frame doesn't navigate, `submit` fires and `formdata` doesn't. The action that a `submit` listener sets is the one that is checked, and a `formdata` listener that moves the action to another origin doesn't get the JSON sent there. The same for a JSON form in a document with an opaque origin (a sandboxed frame, a `data:` URL). The same for URLs that aren't HTTP(S) (`data:`, `blob:`, `javascript:`, …) and URLs that don't parse. A form that isn't a JSON submission still goes to the other origin, and `form-action` in a Content Security Policy still applies. |
| [redirects.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/redirects.https.html) | Redirects of a JSON submission: a 307 or 308 to the form's own origin sends the JSON on; to another origin, directly or after a redirect that stayed on the origin, nothing arrives and the navigation ends in an error; a 301, 302, or 303 is followed as a GET with no body. |
| [body-size.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/body-size.https.html) | An index of 100000 is sent as an array of 100001 items; `a[4294967295]` is refused, with nothing sent and no navigation, or sent whole, never shortened; a name with 1000 nested keys or indexes is sent whole. |
| [user-input.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/user-input.https.html) | With real mouse and keyboard input from `testdriver.js`: checking boxes and pressing the submit button, Enter in a text field, and a click on an image button all submit JSON. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/idl.html) | `enctype`, `encoding`, and `formEnctype` return `"application/json"` for the keyword in any ASCII case, on every element that has them; values that are almost the keyword, the existing keywords, and the defaults are unchanged; the spec's feature detection works; and there are no new interface members. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/rendering.html) | A form with the JSON `enctype` shows the same controls, at the same sizes and places, with the same checkedness and validity, as the form without it. |
| [other-proposals.optional.https.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/other-proposals.optional.https.html) | With the [formatter attribute](../../formatter-attribute/) and the [collector element](../../collector-element/): a formatted value is a string even on a Number or Range input, and a collector submits one string. Each subtest is PRECONDITION_FAILED in a browser that doesn't implement the other proposal, which is why the file is `.optional.`. |

## How they see the request

There's no server to echo a form's request, so [resources/echo-sw.js](resources/echo-sw.js) is a service worker that
stands in for one. It answers requests for `resources/echo` with a page that posts the method, content type, body
(as text and as bytes), query, and origin to its parent, and requests for `resources/redirect` with a redirect of the
status and to the URL that the query names, after telling the test what it received. Forms are put in
[resources/frame.html](resources/frame.html), which is in the worker's scope. For the tests with another origin,
[resources/register.html](resources/register.html) registers the same worker there.

A service worker needs a secure context, and a web-platform-tests server serves only files named `.https.` from one.
So every test that reads a request is named `.https.html`, and each of its subtests starts by asserting
`isSecureContext`. idl.html and rendering.html submit nothing and need no secure context.

## With the polyfill

`node tools/run-tests.mjs --polyfill json-enctype` passes 243 of the 252 subtests. The other 9 are expected failures,
listed in [../polyfill/expected-failures.json](../polyfill/expected-failures.json). No subtest was left out or
weakened because the polyfill fails it. "Limit of script" means script can't do it; "polyfill gap" means it could,
and the polyfill doesn't; "polyfill bug" means the polyfill does something the spec says not to.

| Test | Subtest | Why it fails with the polyfill |
| --- | --- | --- |
| method-and-submitter.https.html | a JSON submission navigates the form's frame to the response | Limit of script: script can't navigate with a JSON body, so the polyfill sends the request with `fetch()` and writes the response into the target. The frame's URL doesn't change. |
| redirects.https.html | a 301 (302, 303) redirect to another origin is followed as a GET with no body (3 subtests) | Limit of script: the polyfill's `fetch()` has the mode `same-origin`, which is what keeps a 307 or 308 from forwarding the body. In that mode every redirect to another origin fails, and script can't read where it pointed to follow it as a GET. |
| other-origins.https.html | a Content Security Policy form-action directive stops a JSON submission, as it stops any other form submission | Limit of script: `fetch()` is governed by `connect-src`, not `form-action`, and script can't read a page's policy to apply it. |
| json-values.https.html | an entry that a formdata listener replaces with the same string loses its JSON value | Polyfill gap: the polyfill gives an entry a type when its value is still its control's value, so it can't tell `set("n", "7")` from no change. It could, by wrapping `FormData`'s methods during the event. |
| json-values.https.html | a form-associated custom element submits strings, and a Number input beside it still submits a number | Polyfill gap: with a custom element in the form the polyfill stops matching entries to controls and submits only strings. It could track what each element passes to `setFormValue()`. |
| redirects.https.html | a 307 (308) redirect to another origin ends the navigation in a network error (2 subtests) | Polyfill gap: the body isn't forwarded, which is the security requirement and passes, but the polyfill only logs the failed request and the target still shows the form's page. It could show an error there. |

No polyfill bug was found.

## Not tested by script

- The console warning of a submission that fails. Script can't read the developer console, so the manual page below
  and the native demo check it.
- A failed submission whose target is a new window. Script can't tell whether a window was opened and left empty.
- The limit on the size of the body. The spec gives no number, so the tests only require that a body of about 500 KB
  is sent, and that a body no browser can build is refused or sent whole, never shortened.

## Manual tests

This page is in WPT's manual test format: open it in the browser and press Pass or Fail for each step. The test
runner doesn't run it. When the page loads, script checks that this browser fails the submission of a JSON form to
another origin (the keyword is known, `submit` fires, `formdata` doesn't); where it doesn't, as in a browser without
the feature, each step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/console-warning-manual.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/manual/console-warning-manual.html) | With the developer tools' console open: a JSON form to another origin, a JSON form to a `data:` URL, and a JSON form that asks for a body of four billion items each send nothing, leave their frame as it was, and report one warning that says the form was not submitted and why. |
