# Visually hidden content: tests

Conformance tests for the [Visually Hidden Content spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline hidden-visually`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (find-in-page, screen readers, how things look). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/resources/helpers.js),
whose checks for "visually hidden" and "shown" first check that the element is rendered, so a browser that treats the
new keywords as plain `hidden` fails them instead of passing because nothing is on screen.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/idl.html) | The spec's feature detection works. `hidden` returns `"visual"` and `"until-focus"` for the new states, and its setter stores them, lowercased. Only an ASCII case-insensitive match of the whole value is a keyword: near misses (spaces, `visuals`, `until-focused`, U+017F) and the earlier drafts' names `visually` and `visually-until-focus` are not, so the getter returns `true` for them and the setter stores `""`. Every other value, set over a visually hidden keyword, behaves as before, and the existing states are unchanged. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/rendering.html) | The user agent rule makes a rendered, clipped box of exactly 1×1px (plus any padding and border) out of the flow that takes up no space, is blockified, and can't be hit by the pointer, in any keyword case, in shadow trees, and after the attribute changes. It sets exactly the spec's six declarations and nothing else (every computed property is compared with an author rule of those declarations). The rule is in the user agent style sheet: any author rule wins, and `revert` returns to it. Plain `hidden`, `until-found`, invalid and near-miss values, nesting, and `embed` are unchanged. The earlier names `visually` and `visually-until-focus` are the Hidden state, not rendered, beside controls with the current names. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/focus.html) | `until-focus` is shown while it, or a descendant, has focus, including when reached with Tab and inside shadow trees, while it or a descendant is the fragment target, and while a popover it, or something in it, triggered is showing (with `popovertarget`, `showPopover({source})`, or `command="show-popover"`), even with focus elsewhere, until every such popover has closed. `visual` stays hidden, also as a container of focus, the target, or a trigger, is focusable and in the Tab order, keeps focus when the keyword is set on the focused element, and is scrolled to, not revealed, as a fragment target. The earlier name `visually-until-focus` is plain `hidden`: it can't take focus, and the fragment and a popover don't reveal it. |
| [revealed.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/revealed.html) | `:revealed` parses, matches a `until-focus` element while it or a descendant has focus or is the fragment target, and while a popover it or a descendant triggered is showing (also from `showPopover({source})`), never matches other elements in any of those cases, including one with the earlier name `visually-until-focus`, and works in author styles as the state changes. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/accessibility.html) | Visually hidden text is in the accessibility tree: it names its ancestors, keeps its role, works with `aria-labelledby` and `<label>`. A hidden ancestor or descendant, `aria-hidden`, or `display: none` still remove it, and text hidden with the earlier names `visually` and `visually-until-focus` is not in the tree. Uses testdriver.js to read the computed role and label. |
| [text.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/text.html) | `innerText` and the selection include visually hidden text, and the element's own `innerText` is its rendered text. |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/copy.https.html) | Copying puts visually hidden text on the clipboard as plain text and as HTML that keeps the `hidden` attribute. It reads the clipboard, which needs a secure context, hence `.https`. |
| [find-in-page.tentative.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/find-in-page.tentative.html) | Find doesn't match text in a visually hidden element, its descendants, or an unrevealed `until-focus` element, and does match it once revealed. Find-in-page has no API, so this uses the non-standard `window.find()` as a proxy, hence `.tentative`; the manual page below checks the find bar itself. |
| [reftests/not-painted.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/reftests/not-painted.html) | A visually hidden element is rendered (it increments a counter), but nothing of it is painted, not even its outline or a 1px sliver, and it takes up no space. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser
and press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its
target is rendered and visually hidden; where it isn't, as in a browser without the feature (where "no matches" or a
description read from hidden text would look right), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/find-in-page-manual.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/manual/find-in-page-manual.html) | Find-in-page doesn't match text in a visually hidden element or its descendants, or in a `until-focus` element that isn't revealed, but does once it is revealed. The polyfill can't do this. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/hidden-visually/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: `aria-describedby` pointing at visually hidden text, what is read aloud, a visually hidden live region, and the screen reader's own find command. |

## With the polyfill

`node tools/run-tests.mjs --polyfill hidden-visually` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) are expected to fail, 19 of 67. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md) and the [polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 16: `:revealed` (all 11 subtests of revealed.html), find-in-page (3),
  `revert` returning to a rule in the user agent style sheet, and keeping focus on an element when its `hidden`
  attribute is set.
- **Polyfill gap** (possible, not done), 3: the two shadow tree subtests, and two popovers from one trigger.
- **Polyfill bug** (wrong): none.
