# Autocurrent attribute: tests

Conformance tests for the [Autocurrent attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature, so a pass
  means the browser does what the spec says. If one passes in a browser without the feature, it is broken:
  `node tools/run-tests.mjs --baseline autocurrent-attribute`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (the look of the current link as you click, Back and Forward, screen readers). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. They
change the page's path with `history.replaceState()` and put it back afterward. Select a test to read it. Each
assertion message says what the spec expects and which section says so. Every subtest that checks that a link isn't
marked first shows a link that is, so it fails in a browser without the feature, and every update is checked both ways:
a link becoming current and one stopping.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/idl.html) | `autoCurrent` reflects its content attribute on every HTML element, limited to only known values, ASCII case-insensitively (not non-ASCII lookalikes such as `ſection`), converting values to strings. It is an enumerable, configurable Web IDL attribute of `HTMLElement` only, whose getter and setter throw for other objects, and its setter runs custom element reactions. |
| [matching.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/matching.html) | Which links match `:current-page` and, with `section`, `:current-section`: queries (ignored), fragments, one trailing slash (not two), the serialized URL (userinfo, scheme, port, path case, percent-encoding), sections by whole segments with the page's scheme, host, and port (userinfo isn't compared, and a section's path may be as long as the page's), the root (also of a page whose path starts with an empty segment), `area` and SVG links and other elements with `href`, the nearest container in both directions (never the link itself), unknown and non-ASCII keywords, the base URL, shadow trees, and links in an iframe, also one whose document URL has an opaque path (`blob:`). |
| [author.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/author.html) | The pseudo-classes parse and work in style sheets, `querySelectorAll()`, `:is()`, `:not()`, and `:has()`, and style follows every change at once. The user agent writes, changes, and removes no attribute, and `ariaCurrent` stays null; a link with an `aria-current` attribute, whatever its value, is left to the author; links that leave their container, or are cloned, are handled. Whether assistive technology is told can't be tested with `testdriver.js`: see the manual test. |
| [updates.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/updates.html) | The state is live, and follows, both ways, `pushState()`, `replaceState()`, history traversal back and forward, Navigation API push, replace, and traversals, fragment navigations, relative links resolving against the new URL, a `base` element, and changes to `autocurrent`, `href`, which container is nearest, and the links in a container. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/examples.html) | The spec's examples: the intro, the intro section example, breadcrumbs, the sidebar with `details:has(a:current-page)`, the opt-out logo, and the pseudo-class style sheet. |
| [candidate-links-in-a-document-tree.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/candidate-links-in-a-document-tree.html) | Only links in a document tree are candidate links: a link in a container that isn't in a document (before it is inserted and after it is removed), in a document fragment, or in a shadow tree, even in a container in the same shadow tree (open and closed), has no state, though the same links are marked in this document's tree; a link in a document made by script is in that document's tree, so it is compared with that document's URL (`about:blank`, an opaque path, compared whole). |

The shared helpers are in [resources/helpers.js](resources/helpers.js).

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its links
match the pseudo-classes as the spec says, and that no `aria-current` attribute was written; where they don't, as in a
browser without the feature, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/autocurrent-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a link to the page is exposed as the current page, a section link as current, the author's `aria-current` wins, and the exposed state follows a URL change. |

## With the polyfill

`node tools/run-tests.mjs --polyfill autocurrent-attribute` runs these tests against the polyfill. The 13 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for two reasons, each explained in the polyfill's
[expected failures](../polyfill/README.md#expected-failures-in-the-conformance-tests):

- **Limit of script** (2): the subtests that no attribute is written (script can't tell accessibility APIs that an
  ordinary link is current without writing `aria-current`).
- **Polyfill gaps** (11): the pseudo-classes in style sheets, in `CSS.supports()`, in `querySelectorAll()`, and inside
  `:is()`, `:not()`, and `:has()` (script can't add them to the selector parser, but could rewrite same-origin style
  sheets and patch the selector APIs); `ariaCurrent` hiding the written attribute; the IDL brand check; and links in
  another document made by script, or in an iframe (`about:srcdoc` and `blob:`).
