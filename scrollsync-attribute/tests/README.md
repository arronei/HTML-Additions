# Scrollsync attribute: tests

Conformance tests for the [Scrollsync attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does what
  the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline scrollsync-attribute`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (how the panes move while you scroll them, and find-in-page). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message added in this round says what the spec expects and which section says so.
Every subtest that checks that a pane doesn't move first shows, in the same subtest, that a pane of a group does, so it
fails in a browser without the feature.

`resources/` has helpers that the tests share.

| Test | What it checks |
| --- | --- |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/accessibility.html) | Uses `testdriver.js`. The wrapper has no role of its own, and a pane's `name` attribute isn't its accessible name. |
| [axis.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/axis.html) | `scrollsyncaxis` on the wrapper keeps only the block or inline axis in step, whichever pane is scrolled, and has no effect on a pane; its keywords match in any ASCII case, an invalid value is `both`, and a change applies to the next scroll. Offsets are measured from the start edge in right-to-left, vertical-rl, vertical-lr, right-to-left vertical, and sideways-lr panes, with axes matched by name across writing modes, both ways. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/examples.html) | The spec's examples: the side-by-side diff, the editor and its preview (a `textarea`, proportional, block axis only), the table header with `overflow: hidden` that follows its body sideways, and one diff per file, each with the same group name. |
| [example-minimap.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/example-minimap.html) | The outline example: the `<html>` element is the wrapper and a pane, and a proportional outline follows the page (the viewport) on the block axis only, both ways. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/groups.html) | Which elements are panes: those inside a wrapper, at any depth, in its tree, whose `name` is identical to the wrapper's `scrollsync` (no case folding, trimming, or normalization; a value with whitespace is one name). The nearest wrapper with the name wins, a wrapper of another name is passed over, a wrapper is its own pane only when its name matches, an empty `scrollsync` or `name` makes no group, and changing or removing either attribute changes the group. A custom element can be the wrapper, and `textarea`, `pre`, `section`, custom elements, and `details` can be panes; form controls and `details` keep their `name` meanings. Shadow trees, slotted elements, other documents, and SVG elements. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/idl.html) | `scrollSync` reflects its content attribute exactly (also `null` and numbers, as a DOMString), and `scrollSyncMode` and `scrollSyncAxis` reflect theirs, limited to only known values, matched ASCII case-insensitively only. The attributes are Web IDL attributes of `HTMLElement` only, on every HTML element, `[CEReactions]`; no `name` IDL attribute is added; and the spec's IDL example. |
| [iframe.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/iframe.html) | A same-origin `<iframe>` pane scrolls its page with the group, in both directions, and lines up when it loads. A frame from another origin neither follows nor moves the group; a frame joins when it navigates to a same-origin page and leaves when it navigates to another origin. The frame keeps its target name, a framed page whose `<html>` is a pane of its own group moves both groups, and the spec's editor and framed preview example. |
| [joining.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/joining.html) | A pane that joins a scrolled group, or gets a synced box, lines up in the next rendering update (before animation frame callbacks) with the pane scrolled last, or else (when that pane has left the group or lost its box) the first settled pane, using the group's mode and axis, without being snapped; nothing else moves and the pane scrolled last doesn't change. Panes that join together don't line up with each other, the pane scrolled last isn't lined up when it joins again, a pane that leaves and joins again lines up again, and the panes of a nearer wrapper that goes join the outer group. |
| [mode.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/mode.html) | A wrapper with `scrollsyncmode="proportional"` keeps the same proportion of each pane's scroll range, end to end, also on the inline axis and from a right-to-left pane's start. The attribute has no effect on a pane, an invalid value is `offset`, and a change applies to the next scroll. A pane that can't scroll stays at its start, a source that can no longer scroll sends the group to its start, and a pane whose content changes size isn't moved until the next scroll. |
| [sync.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/sync.html) | Any pane in a group scrolls the others, before the scroll returns and before the source's `scroll` event (the others fire theirs first, in tree order). Panes stop at their ends without moving the others back, copy only the axes that moved (an axis the wrapper doesn't sync is skipped), aren't scrolled when already in place, don't scroll each other back, fire `scroll` and `scrollend`, follow each step of a smooth scroll and the source's snap position, and aren't smoothed or snapped themselves; moving a pane stops its own smooth scroll. Panes without a synced box are skipped, a scroll timeline follows, and elements that aren't panes scroll on their own. |
| [triggers.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/triggers.html) | Uses `testdriver.js`. Every kind of scroll moves the group: `scrollTo()`, `scrollBy()`, `scrollIntoView()`, `focus()`, fragment navigation, scroll anchoring, a layout change that clamps the position, and the keyboard. |
| [viewport.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport.html) | The `<html>` element can be the wrapper and, with a matching `name`, a pane whose box is the viewport; without the name it is only the wrapper. A viewport that follows fires its `scroll` event at the document, and follows at once, even with `scroll-behavior: smooth` on the root. |
| [viewport-body.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport-body.html) | `scrollsync` and `name` on the `<body>` element don't apply to the viewport. |
| [viewport-joining.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport-joining.html) | When the `<html>` element, already the wrapper, gets a matching `name`, the viewport joins its group and lines up with the pane scrolled last. |
| [viewport-writing-mode.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport-writing-mode.html) | The viewport's axes are those of the principal writing mode, taken from the `<body>` element. |

## Manual tests

Some requirements have no web-exposed API. This page is in WPT's manual test format: open it in the browser and press
Pass or Fail for each step. The test runner doesn't run it. Each step first checks by script that the browser supports
the attribute and that a scroll from script moves the group before it returns; where it doesn't, as in a browser
without the feature or with the polyfill, the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/user-scrolling-manual.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/manual/user-scrolling-manual.html) | Wheel and touchpad scrolls, flings, scrollbar drags, the keyboard, and find-in-page move the other pane in the same frame, a pane that follows isn't snapped while the user scrolls the other, and a same-origin framed page moves with its group. |

## With the polyfill

`node tools/run-tests.mjs --polyfill scrollsync-attribute` runs these tests against the polyfill. The 13 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for three reasons, each explained in the polyfill's
[expected failures](../polyfill/README.md#expected-failures-in-the-conformance-tests):

- **Limit of script** (4): the group moves only when the `scroll` event fires, a frame later, so not at each step of
  a smooth scroll and not before the source's own `scroll` event; and a pane that follows, or that joins and is lined
  up, is still snapped.
- **Polyfill gaps** (6): a scroll made by script doesn't move the group before it returns, nor after each of two
  scrolls made in one frame (the polyfill could wrap the `scrollTop` and `scrollLeft` setters and `scrollTo()` and
  `scrollBy()`); groups inside shadow trees don't sync; a pane that joins is lined up in an animation frame callback
  instead of before them; and the IDL attributes have no Web IDL brand check.
- **Polyfill bug** (3): the axes of the viewport, and of a framed page's viewport, come from the `<html>` element's
  writing mode instead of the principal writing mode; and a pane whose `name` is removed and given back isn't lined
  up when it joins again.
