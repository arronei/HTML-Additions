# Visually hidden content: tests

Conformance tests for the [Visually Hidden Content spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/idl.html) | `hidden` returns `"visually"` and `"visually-until-focus"` for the new states, and its setter stores them, lowercased. Other values behave as before. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/rendering.html) | The user agent rule makes a clipped 1px box out of the flow that takes up no space. Plain `hidden`, `until-found`, and invalid values are unchanged, and author rules win. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/focus.html) | `visually-until-focus` is shown while it, or a descendant, has focus, including when reached with Tab, while it or a descendant is the fragment target, and while a popover it opened is showing. `visually` stays hidden and focusable. |
| [revealed.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/revealed.html) | `:revealed` parses, matches a `visually-until-focus` element while it or a descendant has focus or is the fragment target, and while a popover it opened is showing, never matches other elements, and can be used in author styles. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/accessibility.html) | Visually hidden text is in the accessibility tree: it names its ancestors, keeps its role, and works with `aria-labelledby`. Uses testdriver.js to read the computed role and label. |
| [text.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/text.html) | `innerText` and the selection include visually hidden text. |

## Manual test

Find-in-page has no web-exposed API, so it has no automated test. Open a page with
`<p>Read the report <span hidden="visually">(opens in a new tab)</span>.</p>`, search for "new tab", and check that
the browser reports no match. The polyfill can't do this.
