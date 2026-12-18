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
| [axis.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/axis.html) | `scrollsyncaxis` on the wrapper keeps only the block or inline axis in step and has no effect on a pane, and offsets are measured from the start edge in right-to-left and vertical-rl panes, with axes matched by name across writing modes. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/groups.html) | Which elements are panes: those inside a wrapper, at any depth, in its tree, whose `name` is the wrapper's `scrollsync` value. The nearest wrapper with the name wins, a wrapper can be its own pane, and a form control's `name` keeps its form meaning. Removing either attribute ends the membership. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/idl.html) | `scrollSync` reflects its content attribute, and `scrollSyncMode` and `scrollSyncAxis` reflect theirs, limited to only known values. |
| [iframe.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/iframe.html) | A same-origin `<iframe>` pane scrolls its page with the group, in both directions, and lines up when it loads. A frame from another origin takes no part. |
| [joining.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/joining.html) | A pane that joins a scrolled group, or gets a scroll container box, lines up with the pane scrolled last, using the group's mode and axis, and the others don't move. |
| [mode.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/mode.html) | A wrapper with `scrollsyncmode="proportional"` keeps the same proportion of each pane's scroll range, end to end. The attribute has no effect on a pane. A pane whose content changes size isn't moved until the next scroll. |
| [sync.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/sync.html) | Any pane in a group scrolls the others, before the scroll returns. Panes stop at their ends, copy only the axes that moved, don't scroll each other back, fire `scroll`, follow smooth scrolls, and aren't smoothed or snapped themselves. Panes take part only while they're scroll containers. |
| [viewport.html](https://github.com/arronei/HTML-Additions/blob/main/scrollsync-attribute/tests/viewport.html) | The `<html>` element can be the wrapper and, with a matching `name`, a pane whose box is the viewport. |
