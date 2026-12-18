# Autocurrent attribute: tests

Conformance tests for the [Autocurrent attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. They
change the page's path with `history.replaceState()` and put it back afterward. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/idl.html) | `autoCurrent` reflects its content attribute on every HTML element, limited to only known values. |
| [matching.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/matching.html) | Which links match `:current-page` and, with `section`, `:current-section`: queries (ignored), fragments, trailing slashes, whole path segments, the root, other origins, `area` and SVG links, nested containers, unknown keywords, and the base URL. |
| [author.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/author.html) | The pseudo-classes parse and work in style sheets, the user agent writes no attribute, a link with an `aria-current` attribute is left to the author, and links that leave their container, or are cloned, are handled. Whether assistive technology is told can't be tested with `testdriver.js`. |
| [updates.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/updates.html) | The state is live, and follows `pushState()`, `replaceState()`, history traversal, Navigation API navigations, fragment navigations, and changes to `autocurrent`, `href`, and the links in a container. |

The shared helpers are in [resources/helpers.js](resources/helpers.js).
