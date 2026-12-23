# Linked form controls: tests

Conformance tests for the [Linked form controls spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature.
  It is a deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser
  does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline linked-form-controls`, in a stock Chrome, fails and names it ("passes without
  the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change), and a check by eye, with a reference, where a person has to type, paste, or pick. Checks by eye are disabled, reading NOT SUPPORTED, where the feature is missing. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. Each assertion message says what the spec expects and which section says so. They share
[resources/helpers.js](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/resources/helpers.js).

A subtest about something that must not happen (focus stays, text isn't spread, a control isn't joined) first shows,
in the same subtest, that the feature is working: the same action does move focus, spread text, or join where it
should. A browser with no `link` attribute fails that first step instead of passing because nothing happened.

Every file but `idl.html` and `form-submission.html` uses [testdriver.js](https://web-platform-tests.org/writing-tests/testdriver.html)
to send trusted keys and clicks. The two `.https` files write to the clipboard, which needs a secure context.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/idl.html) | `link` is an accessor on `HTMLInputElement.prototype` and `HTMLSelectElement.prototype` that reflects the `link` attribute as a string, on every input and select, runs custom element reactions, and throws on other objects. No other interface gains it, `body.link` is unchanged, and there is no `linkElement`. The spec's feature detection and script example work. |
| [form-submission.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/form-submission.html) | Linked controls that share a name submit one joined entry, where the first of them is, with at most one `dirname` entry: for every linkable type and for selects, in `FormData`, the `formdata` event, and real submissions (`requestSubmit()`, `submit()`, a button). Every control that isn't linkable is left out of the group without splitting it. Covers disabled and datalist members, read-only, hidden, inert, and empty members, form owners and the `form` attribute, exact name and group-name matching, other trees and detached trees, a submitter with the group's name, validation of each segment, and `form.elements`, which is unchanged. |
| [link-groups.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/link-groups.html) | What a link group is, seen through typing and the arrow keys: the linkable input types, controls that aren't linkable, one form owner or none, one tree (a shadow tree and an iframe have their own), identical group names, and groups that follow the document as it changes. |
| [typing.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/typing.html) | Typing fills each control and advances focus when the control is full and the caret is at the end, as the spec's distribution example shows, in tree order, selecting the next control's contents and skipping unavailable controls. The check runs after the `input` event and sees what its listeners did. Typing past the end spills into the next control, typing inside a full control replaces the character after the caret, and typing over a selection replaces the selection; both replace only what they must, never splits a character, sets the dirty value flag, and stops at a password boundary or when `beforeinput` is canceled. Script changes and script-dispatched events move nothing, and deleting never advances. |
| [paste.https.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/paste.https.html) | Pasting spreads text across the group as the spec's distribution example shows, from the control it was pasted into, skipping unavailable controls. A numeric group (every text control has `inputmode="numeric"`) keeps only decimal digits, of any script, before the text is measured; other groups keep every character, and typed text is never filtered. Distribution never splits a surrogate pair, stops at selects and between password and other controls, counts as a user edit, fires `input` at each changed control in order after focus has moved, and `change` and user validity at the controls in between; the first and last controls get `change` when they lose focus. Canceling `beforeinput` stops it. |
| [keyboard-navigation.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/keyboard-navigation.html) | The arrow keys, Backspace, Delete, and word deletion cross between linked controls, in right-to-left controls too, skipping unavailable controls; Home, End, and the word and line keys don't. Not while extending or collapsing a selection, only with the selection collapsed at the edge of the value, not into or out of a select, and not when `keydown` is canceled. Backspace deletes in the previous control what it would delete in a plain field, and fires that deletion's events there. Delete at the end of a control removes the start of the next one without moving focus, as much as in a plain field, as a user's change (dirty value flag, undo), with trusted, cancelable `InputEvent`s at the next control, and does nothing when the next one is empty or a select. |
| [select.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/select.html) | Picking an option from a select's drop-down box advances focus, after its `input` and `change` events, if the select still has focus. Changing the option with the keyboard while the box is closed, a list box, a change from script, and a `change` event from script don't. |
| [examples.https.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/examples.https.html) | The spec's examples from start to finish, with the markup as the spec has it: the telephone number, the one-time code, the card number with its expiry selects, the country code select, and the non-conforming markup. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser
and press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that the
browser has the `link` attribute and that the step's own controls are a link group (they submit one joined entry);
where they aren't, as in a browser without the feature (where "focus stayed" would look right), the step fails at
once and its buttons are disabled. Under each form a line shows the values, where focus is, and what the form would
submit, and a log lists the events.

| Test | What it checks |
| --- | --- |
| [manual/autofill-manual.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/manual/autofill-manual.html) | Autofill spreads a value that is too long for its control across the group without moving focus, keeps only digits in a numeric group, and never advances focus. The polyfill can't do this. |
| [manual/user-setting-manual.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/manual/user-setting-manual.html) | The browser has a setting that turns automatic advance off for every page. With it off, a full control and a picked option keep focus, and typing past the end, the arrow keys, and Backspace still move between the controls. The polyfill has no such setting. |
| [manual/input-methods-and-drop-manual.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/manual/input-methods-and-drop-manual.html) | Focus advances when an input method composition is committed, not while it is in progress; dropped text is spread across the group, and filtered in a numeric group; accepting a spelling correction that fills a control advances focus. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/linked-form-controls/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: a linked control says where it sits in its group, and the next control is announced when focus advances. The spec's mapping is still an open issue, so this page records what a browser does. |

## With the polyfill

`node tools/run-tests.mjs --polyfill linked-form-controls` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) are expected to fail, 19 of 211. Each is labelled in
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-differences-found-by-the-subtests) and the
[polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec):

- **Limit of script** (impossible in JavaScript), 3: undoing a Delete made in a control that doesn't have focus;
  trusted events for that Delete; and user validity for a control filled without focus.
- **Polyfill gap** (possible, not done), 10: `keydown` reaching `document` before focus moves (the polyfill could move
  focus in a task after the dispatch); the browser's own word boundaries for a word Delete (an apostrophe inside a
  word); the two brand checks of the `link` accessors; forms with a form-associated custom element; a submitter that
  shares the group's name; forms that aren't in the page; `beforeinput` for a Backspace that crosses; distributed
  text as a user edit (`minlength`); and `change` on blur at the first and last controls of a distribution.
- **Polyfill bug** (wrong), 6: it acts on key, `input`, `beforeinput`, and `change` events that script dispatched (4
  subtests); it removes pasted line breaks where Chromium turns them into spaces; and it puts the joined entry at the
  first member that made an entry, not at the first member, when that member is a select with nothing selected.
