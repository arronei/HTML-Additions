# Scrollsync attribute: tests

Conformance tests for the [Scrollsync attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/` has helpers that the tests share.

| Test | What it checks |
| --- | --- |
| [axis.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/axis.html) | `scrollsyncaxis` keeps only the block or inline axis in step, an axis needs both panes to sync it, and offsets are measured from the start edge in right-to-left and vertical-rl panes, with axes matched by name across writing modes. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/idl.html) | `scrollSync` reflects its content attribute, and `scrollSyncMode` and `scrollSyncAxis` reflect theirs, limited to only known values. |
| [mode.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/mode.html) | Panes that are both `proportional` keep the same proportion of their scroll range, end to end. Otherwise they keep the same offset. |
| [sync.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/sync.html) | Any pane in a group scrolls the others, before the scroll returns, and only panes with the same name in the same tree. Panes stop at their ends, copy only the axes that moved, don't scroll each other back, fire `scroll`, follow smooth scrolls, and aren't smoothed or snapped themselves. Panes take part only while they're scroll containers with the attribute. |
| [viewport.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport.html) | `scrollsync` on the `<html>` element applies to the viewport. |
