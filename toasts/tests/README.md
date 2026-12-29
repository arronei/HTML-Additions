# Toasts: tests

Conformance tests for the [Toasts spec](../spec/), for browsers that implement it. They test the spec, not the polyfill,
and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  still manual or untestable, how long the tests take and why, and where the spec is ambiguous.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline toasts`, in a stock Chrome, fails and names any that does.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it in a moment (UNCHANGED for behavior the feature mustn't change), and a check by eye where it can't (how long toasts stay, the keyboard, other windows, assistive technology, the browser's own interface). |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a test
to read it. Each assertion message says what the spec expects and which section says so.

The whole suite takes about 90 seconds with the polyfill, most of it in the four files marked "slow", because the time that a
toast stays is the browser's. They need a browser whose user hasn't asked to keep messages until they are closed, and a window that has
the focus. A file whose name ends in `.optional.html` tests what the spec only recommends: a browser that fails it can still conform.

| Test | What it checks |
| --- | --- |
| [showing.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/showing.html) | The keyword among the others; any element can be a toast; toasts and other popovers leave each other open; no light dismiss; no way to show a toast moves focus; the methods, buttons, events, and their source; a change of state and removal hide it; pressing a button in it doesn't; toasts in shadow trees. |
| [popovers.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/popovers.html) | Toasts beside nested auto popovers, hint popovers, and dialogs; a click in a toast dismisses an auto popover and never the toast; a toast inside a popover, and a popover inside a toast. |
| [stack.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/stack.html) | One stack at the block-end, inline-end corner in seven writing modes, the last one displayed nearest the edge, that closes its gaps and stays above later popovers, dialogs, and a fullscreen element, but not above what opens inside a toast. Toasts can be used while an element is fullscreen. They are displayed by a rendering update, after the animation frame callbacks; those that don't fit wait, in order; a message without controls passes waiting toasts with some, and has a place kept free; what counts as a control; a toast alone never waits; every way that a toast goes makes room; frames have stacks of their own. |
| [toasts-box.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/toasts-box.html) | `::toasts`, the box of the stack: its default style; a page can move and center the stack, and set the space around and between toasts, also while they are displayed; toasts are in flow in it, whatever their own position, but inherit from their parent element; what fits follows it; clicks beside and between toasts reach the page; a toast that fades out keeps its place. |
| [modal.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/modal.html) | Toasts are above modal dialogs and usable with the mouse and the keyboard, and only they are; a click in one, or a press that begins or ends in one, light dismisses no dialog, but one inside a toast is dismissed as usual; they don't move in the document; the `inert` attribute still applies. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/keyboard.html) | <kbd>Escape</kbd> hides only the toast that has the focus, and otherwise goes where it goes without toasts; it closes a menu or a dialog in the toast first; the focus then goes to the first control of the nearest newer toast, of an older one, or back to where the user was, without scrolling; <kbd>Tab</kbd> finds a toast at its place in the document. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/accessibility.html) | Which elements get the role `status`, also with `role="none"`, which keep their own, and that a modal dialog doesn't hide toasts from assistive technologies. |
| [clock.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/clock.html) | Slow, about 11 seconds. A mouse that rests on a toast or on a menu in it, a finger, and focus hold every toast of the document, and no other document's; then, and after a change of text, the clock starts again from the beginning. What counts as a change of text: a word, a link, an image's text alternative, or text that is shown, and not a button's label, hidden text, or digits only. A waiting toast's clock starts when it is displayed; timing out fires the events, before the animation frame callbacks. |
| [time.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/time.html) | Slow, about 13 seconds. A longer text stays longer; focus or the pointer in one toast holds them all. |
| [controls.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/controls.html) | Slow, about 26 seconds. Every toast goes by itself, also one with a control; what doesn't make a toast stay longer, among toasts with the same text, also when a control goes. It fails a browser whose toasts with a button stay longer than 50 seconds, because a test can't wait longer. |
| [controls.optional.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/controls.optional.html) | Slow, about 26 seconds. What the spec recommends: a toast with a control stays longer than one with the same text and none, by at least 20 seconds, also when it gets the control later. |
| [reftests/above-dialog.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/reftests/above-dialog.html) | A toast is painted above a modal dialog, its backdrop, and a popover that are shown after it. |
| [reftests/waiting-backdrop.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/reftests/waiting-backdrop.html) | The `::backdrop` of a toast that waits isn't rendered. |

## Expected failures with the polyfill

101 of the 147 subtests pass with the polyfill. The other 46 are in [expected-failures.json](../polyfill/expected-failures.json), and
[REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill) gives the reason for each. None is a limit of script.

| Kind | Subtests | What fails |
| --- | --- | --- |
| Polyfill gap (possible, not done) | 36 | `::toasts`, which the polyfill doesn't read (14, toasts-box.html); the default role (5, showing.html and accessibility.html); the corner in other directions and writing modes (5, stack.html); a toast moves in the document while a modal dialog is open, and a click or a press in one dismisses a dialog that isn't modal (3, modal.html); a `dialog` element that is a toast takes the focus, and toasts in shadow trees (3, showing.html); the Tab order after a button that shows a toast (keyboard.html); controls in closed shadow trees, and fullscreen (3, stack.html); changes of digits, and of an image's text alternative (2, clock.html). |
| Polyfill bug (wrong) | 10 | A toast in an inert part of the page is usable over a modal dialog (modal.html); focus is lost when a change of the attribute hides a toast, <kbd>Escape</kbd> hides a toast before the menu or dialog that is open in it, and the page scrolls when the focus goes back (4, keyboard.html); a toast that gains or loses its controls keeps its first time (2, controls.html and controls.optional.html); toasts cover a menu that is inside one, are displayed too early in a frame, and keep free a line of the wrong size (3, stack.html). |

## Manual tests

No WebDriver command says what a screen reader says, changes the user's setting, or reaches the browser's own interface. In a browser
without the feature, each step fails at once with its buttons disabled.

| Test | What to check |
| --- | --- |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/manual/assistive-technology-manual.html) | With a screen reader: when and how toasts are announced, with controls, as an alert, after a change of text, while waiting, and over a modal dialog; that each is announced only once, a countdown isn't announced every second, and an inert or hidden toast isn't announced; and that a toast stays while it is read. |
| [manual/browser-interface-manual.html](https://github.com/arronei/HTML-Additions/blob/main/toasts/tests/manual/browser-interface-manual.html) | The key that moves to the toasts and back, other windows and tabs, typing in the address bar, the setting for how long messages stay, and the list of past messages. |
