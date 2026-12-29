# Confirm attribute: tests

Conformance tests for the [Confirm attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says: a subtest that checks that nothing happened first shows the feature working (a
  control element asks, or the page is inert because a prompt is open). If another subtest passes in a browser
  without the feature, that subtest is broken: `node tools/run-tests.mjs --baseline confirm-attribute`, in a stock
  Chrome, fails and names it ("passes without the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (answering with keys, what the prompt shows, links opened in a new tab, the styled prompt, screen readers). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so.

The prompt isn't in the DOM, so the tests that use `testdriver.js` answer it with real key presses: focus starts on
Cancel, so <kbd>Enter</kbd> declines, <kbd>Tab</kbd> then <kbd>Enter</kbd> confirms, and <kbd>Esc</kbd> declines.
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/resources/helpers.js)
has the helpers they share, including `assert_prompt_open()`, which checks that the page is inert, as it is while a
prompt is open.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/idl.html) | `confirmMessage` reflects `confirm` on buttons, inputs, and links (a DOMString accessor with `[CEReactions]`, on those four interfaces only, whether or not the attribute applies); there's no `confirm` property, so inline handlers still reach `window.confirm()`; `onconfirm` and `ondecline` are on `GlobalEventHandlers` (HTML, SVG, and MathML elements, the document, the window), as IDL and content attributes. |
| [applies.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/applies.html) | Where the attribute applies: `area` links ask; links without `href`, inputs in other states (also through implicit submission), `summary`, and `div` don't; an empty value doesn't ask on any kind of element, and a value of only white space does. Uses `testdriver.js`. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/events.html) | `confirm` and `decline`: plain, trusted, non-composed events that bubble to the window and can't be canceled; `confirm` fires just before the action, so its listeners see the page as it was; the content attribute handlers run; a declined prompt doesn't cancel or close a `dialog` around the button. Uses `testdriver.js`. |
| [activation.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/activation.html) | The action runs with the transient activation of the confirm button: a `target="_blank"` link clicked from script opens after the user confirms, before any activation and after an earlier one expired. The first subtest needs a page nobody has touched; if the page has had user activation it reports PRECONDITION_FAILED instead of a failure, so load the page again. Uses `testdriver.js`. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/styling.html) | `::confirm` and `::confirm::backdrop` parse; an open prompt has the user agent style sheet's values, inherits from its element, and takes author rules. `::confirm-message`, `::confirm-cancel`, and `::confirm-accept` parse, have the user agent style sheet's values, take author rules, and match pseudo-classes by the state of each button; focus starts on the prompt's box when the cancel button is hidden, and on the cancel button when the message scrolls. Uses `testdriver.js`. |
| [reftests/backdrop.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/reftests/backdrop.html) | An open prompt is in the top layer with a `::backdrop` that covers the page and can be styled. |
| [submit.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/submit.html) | A submit button asks after constraint validation and before `submit`, through clicks, implicit submission, and `requestSubmit(button)`, for `<button>`, `type=submit`, and `type=image`. An empty attribute or a canceled click doesn't ask. Also: `button.click()` asks, a second submission while the prompt is open doesn't submit twice, validation runs again after the user confirms, `form.submit()` doesn't ask, submit buttons with no form owner ask, and the confirmed submission keeps the user involvement of the one that asked (a user's click or `requestSubmit()`). Uses `testdriver.js`. |
| [actions.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/actions.html) | Reset buttons, custom and built-in commands, popover targets, and links act only after the user confirms; buttons with no action of their own fire `confirm` and `decline`; checkboxes, disabled buttons and inputs (through a real click, `click()`, or a dispatched `click` event), and canceled clicks don't ask; `click` listeners run before the prompt; a confirmed link keeps an `ismap` image's coordinates and the click's user involvement; a link with `download` asks. Uses `testdriver.js`. |
| [prompt.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/prompt.html) | Focus starts on Cancel and returns to the element; <kbd>Esc</kbd> declines; the page is inert while the prompt is open; a second activation doesn't open another prompt; removing the element closes it without an answer, and it asks again once it is back. Also: focus goes back to whatever had it, Space declines, the page is inert to focus only while the prompt is open, and script keeps running; the prompt is closed and focus is back before `decline` or `confirm` fires; removal closes the prompt at once, gives focus back, and putting the element back in the same task doesn't bring the prompt back. Uses `testdriver.js`. |
| [changes.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/changes.html) | Removing or emptying the attribute, disabling the button or a `fieldset` around it, or removing a link's `href` while the prompt is open closes it as declined, and the action doesn't run; changing the question keeps it open. Also: an input changed to another type, a disabled input, an area that loses its `href`; a button in a disabled fieldset's first legend keeps its prompt; changes undone before the rendering update keep it; prompts close in tree order and give focus back; activating the confirm button of an element that can't ask at that moment declines. Uses `testdriver.js`. |
| [new-tab.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/new-tab.html) | A link opened with <kbd>Control</kbd> and a click, <kbd>Shift</kbd> and a click, or a middle click, asks in the current page first; it opens elsewhere, once, only after the user confirms, and nothing opens if they decline. [resources/opened.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/resources/opened.html) reports that it opened (on the BroadcastChannel named in its URL's fragment, if any). Uses `testdriver.js`. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser
and press Pass or Fail for each step. The test runner doesn't run them. Each page first checks by script that a click
on a button with the attribute opens a prompt (the page becomes inert) and holds back the button's action; where it
doesn't, as in a browser without the feature, every step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [manual/prompt-manual.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/manual/prompt-manual.html) | What the prompt shows: the message with its line breaks, "Cancel", the confirm button named like the element (`aria-label`, `aria-labelledby`, value, `alt`) or "OK"; the message stays the one from when it opened; it looks like a modal dialog over a backdrop; other close requests decline; "Open link in new tab" asks first, and copying or dragging a link doesn't. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/confirm-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the prompt is a modal `alertdialog` named by its message, the user stays inside it, the confirm button says what will happen, and focus goes back when it closes. |

## With the polyfill

`node tools/run-tests.mjs --polyfill confirm-attribute` runs these tests against the polyfill: 96 of 119 pass. The 23
subtests in [expected-failures.json](../polyfill/expected-failures.json) fail for these reasons, as the polyfill's
[README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) says:

- **Limit of script:** no `::confirm` or pseudo-elements for its parts (all of styling.html and reftests/backdrop.html); `confirm` and `decline` aren't
  trusted (events.html); a confirmed link or form isn't a user-initiated navigation (actions.html, submit.html); a
  removed element's prompt closes at the next frame, not at once, and stays if the element is back by then
  (prompt.html).
- **Polyfill gap:** the `onconfirm` and `ondecline` content attributes (idl.html, events.html); no `onconfirm` or
  `ondecline` on SVG and MathML elements (idl.html); prompts closed by changes close in the order they opened, not tree
  order (changes.html).
- **Polyfill bug:** a confirmed link loses an `ismap` image's coordinates (actions.html); a `click` event dispatched
  at a disabled button or input asks (actions.html).
