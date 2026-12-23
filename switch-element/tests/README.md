# Switch element: tests

Conformance tests for [The Switch Element](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/idl.html) | The interfaces and their attributes, that the parser keeps the parts inside the switch, `form.elements`, labels, and custom validity. |
| [state.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/state.html) | The `checked` attribute is the starting state only. `:checked`, `:default`, `:disabled`, and `:enabled` match, and a clone keeps the state. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/activation.html) | A click, Space, and a click on the label change the state once and fire `click`, `input`, and `change`. Canceling the click puts the state back. Enter submits the form. A disabled switch does nothing. |
| [dragging.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/dragging.html) | The thumb follows the pointer, and the side it is let go on decides, in three writing directions. Going back changes nothing. Canceling the click refuses the drag. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/forms.html) | Only switches that are on are submitted, in tree order. Equal names don't make a group. A reset goes back to the attribute. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/rendering.html) | Which end is on in each writing direction, and the spec's edge cases: sides of different lengths, content longer than the thumb, a narrow container, extra children, and no content. `switch-position` can be set, read, and animated. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/accessibility.html) | The role is `switch`, the name comes from the label and not from the content, and the switch can have the focus. |

## Not covered

`testdriver.js` can read an element's role and name but not its state, so no automated test covers the mapping to
`aria-checked`. Check it with a screen reader: each change should be announced, such as "Wi-Fi, switch, on". Forced colors,
reduced motion, printing, and dragging with a finger also need a check by hand.
