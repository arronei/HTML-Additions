# Note presentations: tests

Conformance tests for the [Note presentations spec](../spec/), for browsers that implement it and the
[note element](../../note-element/). They test the spec, not the polyfill, and load no polyfill unless the URL has
`?polyfill`. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Some use
`testdriver.js` to press keys and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/note-presentations/tests/rendering.html) | Sidenotes sit in the inline-end margin, level with their call, at 12em wide unless styled, without narrowing the text, and in the left margin for right-to-left text. A popover note is hidden until its call is activated. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/note-presentations/tests/keyboard.html) | Enter on the call shows a popover note, and Escape or Enter again hides it. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/note-presentations/tests/accessibility.html) | A sidenote is a `doc-footnote` named "Footnote" and its mark, and `aria-label` overrides the name. |
| [dynamic.html](https://github.com/arronei/HTML-Additions/blob/main/note-presentations/tests/dynamic.html) | Changing styles moves a note between the sidenote and footnote presentations. |

[resources/fixture.js](resources/fixture.js) has the helpers they share. It is this folder's own copy.

## Not covered

- Footnotes at the foot of a printed page, and popover notes becoming footnotes in print, which need paged output.
- A popover note's position beside its call, and light dismiss.
- The expanded and collapsed state of a popover note's call, which testdriver can't read.
