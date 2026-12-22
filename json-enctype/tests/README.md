# JSON form submission: tests

Conformance tests for the [JSON form submission spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [encoding.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/encoding.html) | The JSON body: paths, repeated names, `[]`, invalid paths, names that clash, `null` for gaps in arrays, numbers, `true`, `false` for unchecked checkboxes with no `value`, files, UTF-8 with any `accept-charset`, and entries that a `formdata` listener changes. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/idl.html) | `enctype`, `encoding`, and `formEnctype` know the `application/json` keyword, and there are no new interface members. |
| [submission.html](https://github.com/arronei/HTML-Additions/blob/main/json-enctype/tests/submission.html) | When JSON is sent: `formenctype`, `form.submit()`, `GET` forms, a canceled submit event, and a JSON form that posts to another origin or to a URL that isn't HTTP(S), which is not submitted and fires no `formdata` event. `new FormData(form)` is unchanged. |

## How they see the request

There's no server to echo a form's request, so [resources/echo-sw.js](resources/echo-sw.js) is a service worker that
answers requests for `resources/echo` with a page that posts the method, content type, body, and query to its
parent. Forms are put in [resources/frame.html](resources/frame.html), which is in the worker's scope. For the
cross-origin test, [resources/register.html](resources/register.html) registers the same worker on the other origin,
and the form targets that frame.

Not yet tested: a 307 redirect to another origin, which needs a server that redirects.
