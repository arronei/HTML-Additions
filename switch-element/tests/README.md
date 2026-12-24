# Switch element: tests

Conformance tests for [The Switch Element](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is still
  manual or untestable, and where the spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline switch-element`, in a stock Chrome, fails and names any that does.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't (the look, dragging, the keyboard, forced colors, assistive technology). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a test
to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/idl.html) | The interfaces, their members, and how the attributes convert values; that the parser keeps the parts inside the switch; `form.elements`, the form owner, and labels; custom validity; custom element reactions; and that SVG's `switch` stays as it is. |
| [state.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/state.html) | The `checked` attribute is the starting state only, until the state is dirty. `:checked`, `:default`, `:disabled`, and `:enabled` match, and `:indeterminate` never does. A clone copies the state and the dirty flag, and going back in the history restores the state. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/activation.html) | A click, Space, and a click on the label change the state once and fire `click`, `input`, and `change`. Canceling the click puts the state and the dirty flag back, and stopping its propagation changes nothing. A switch that isn't connected fires only `click`. Enter does what it does on a checkbox. A disabled switch does nothing. |
| [dragging.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/dragging.html) | The thumb follows the mouse or a finger, and the side it is let go on decides, with exactly one click, wherever that is. Going back changes nothing. Canceling the click refuses the drag. A drag ends, with no click, when the pointer is canceled, the switch is disabled or removed, or script or a form reset changes the state. Only the main button drags, and no drag and drop starts. |
| [drag-position.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/drag-position.html) | Where the thumb is during a drag: from where it was when the pointer was pressed, by the distance moved since then, between 0 and 1, under the pointer whatever the page's style, in every writing mode and direction, above the page's own declarations, and with no transition. Which side 0.5 is on. |
| [switch-position.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/switch-position.html) | The `switch-position` property and the `switch-position()` function: values, where they are valid, clamping, inheritance, animation, the cascade, and the default transition. |
| [forms.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/forms.html) | Only switches that are on are submitted, in tree order. Equal names don't make a group. A reset goes back to the attribute. Constraint validation, and the form owner that the parser gives. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/rendering.html) | Which end is on in each writing direction, the size of the sides, the thumb in front of them, which children are shown, also in the thumb, `::slider-thumb`, and the spec's edge cases: sides of different lengths, content longer than the thumb, a narrow container, extra children, and no content. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/accessibility.html) | The role is `switch`, the name comes from the label and not from the content, `aria-checked` has no effect on the state, and the switch can have the focus. |
| [reftests/on-off.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/on-off.html), [on-off-without-color.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/on-off-without-color.html), [on-off-by-thumb.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/on-off-by-thumb.html), and [on-off-print.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/on-off-print.html) | On and off are drawn differently: also without color, by the place of the thumb alone, and in print. Each page must not look like its reference. |
| [reftests/accent-color.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/accent-color.html) and [ellipsis.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/ellipsis.html) | `accent-color` changes the color, and content that is cut off ends in an ellipsis. Each page must not look like its reference. |
| [reftests/empty-thumb.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/empty-thumb.html), [unrendered-content.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/unrendered-content.html), and [parts-as-boxes.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/reftests/parts-as-boxes.html) | An empty `<thumb>` looks like no `<thumb>`, other content in a switch isn't drawn, and the parts are ordinary boxes that a page can style. |

## Expected failures with the polyfill

141 of the 208 subtests pass with the polyfill. The other 67 are in
[expected-failures.json](../polyfill/expected-failures.json), and [REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill)
names each one with its reason.

| Kind | Subtests | What fails |
| --- | --- | --- |
| Limit of script (impossible in JavaScript) | 1 | The events can't be trusted (activation.html). |
| Polyfill gap (possible, not done) | 37 | The CSS names are stand-ins (10, with custom element reactions); form controls the browser doesn't know (10); clicks that never reach the polyfill's listener on `window` (2); attributes and clones that are seen late or not at all (3); the click after a drag isn't the browser's (2); text directly in a switch (2); the browser's own drag and drop (4); attributes that the page can see, vertical dragging with a finger, restoring the state, and shadow trees (1 each). |
| Polyfill bug (wrong) | 29 | A `click` that is canceled late or isn't a `MouseEvent` (2); Enter and the default button (3); where a drag starts and how far the thumb travels (8); disabling or removing the switch, or changing its state, during a drag (10); SVG's `switch` (1); a style sheet from before the spec's was corrected (5). |

## Manual tests

`testdriver.js` can read an element's role and name but not its state, and can't turn on forced colors, open a print preview, use two
fingers, or cancel the pointer in the middle of a drag. In a browser without the feature, each step fails at once with its buttons disabled.

| Test | What to check |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: each state, a change of state, that the words on the switch aren't read, and an author's `aria-checked`. |
| [manual/appearance-manual.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/manual/appearance-manual.html) | On and off can be told apart, also without color, disabled, in forced colors mode, and in print. The motion, and the ellipsis. |
| [manual/dragging-manual.html](https://github.com/arronei/HTML-Additions/blob/main/switch-element/tests/manual/dragging-manual.html) | Dragging with a mouse and with a finger, a second finger, and a drag that the system interrupts. |
