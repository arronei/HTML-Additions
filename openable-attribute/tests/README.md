# Openable attribute: tests

Conformance tests for the [Openable Attribute spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists the testable requirements in the spec, the subtests that check them, and what is manual or not tested yet.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline openable-attribute`, in a stock Chrome, fails and names any that does.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how.

| Test | What it checks |
| --- | --- |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/rendering.html) | `openable` and `open`: closed at first, `:open`, which elements it works on, table parts, author styles, and `hidden` and `popover` on the same element. |
| [commands.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/commands.html) | `toggle`, `open`, and `close`: the state they set, the `command` event, when they are valid, forms, disabled buttons, elements inside each other, and shadow trees. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/events.html) | `beforetoggle` and `toggle`: when they fire, their states and source, canceling, changes by the page, and several changes in a row. |
| [groups.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/groups.html) | `openablegroup`: opening one closes the others, joining a group, the first in the markup, and what is in a group. |
| [focus.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/focus.html) | `autofocus`, where focus goes when an element closes, the tab order, and the keyboard. |
| [revealing.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/revealing.html) | Links to a fragment, text fragments, slotted content, `beforematch` listeners, and `hidden="until-found"`. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/idl.html) | The IDL attributes and the three methods. |

No subtest passes in a browser without the feature. With the polyfill, 118 of the 123 subtests pass.
[The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why the other 5 don't.

## Manual test

[manual/openable-manual.html](https://github.com/arronei/HTML-Additions/blob/main/openable-attribute/tests/manual/openable-manual.html) is for a person: what assistive technology is told, and find-in-page. In a browser
without the feature, each step fails at once with its buttons disabled. No one has run it yet, because no browser implements the spec.
