# Clearable attribute: tests

Conformance tests for the [Clearable Attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual, and what the spec leaves open.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature. If one does, it is
  broken: `node tools/run-tests.mjs --baseline clearable-attribute`, in a stock Chrome, fails and names it.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check where script can see the behavior and a check by eye where it can't. Checks by eye are disabled where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. All but the first use `testdriver.js` to click and press keys.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/idl.html) | `clearable` is a member of `HTMLInputElement` and reflects the boolean attribute, in every state. |
| [clear.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/clear.html) | Clicking the clear button of a text control empties it, fires `input` then `change`, which bubble, and focuses it. No button without the attribute, on an empty, read-only, or disabled control, or for `click()`; a required control keeps it; it is on the left in a right-to-left control; it follows script-set values, form reset, and the attribute being added and removed. |
| [types.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/types.html) | The button clears each state the attribute applies to, from search to datetime-local, and does nothing on a range or a checkbox. The box is the same size with and without the button, and no wider than a plain control. |
| [file.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/file.html) | The button removes a file control's files, all of them when it is `multiple`; Delete and Backspace do the same; a control without the attribute, or disabled, keeps its files. |
| [textarea.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/textarea.html) | `clearable` reflects on a textarea; the button, at the top of the slot, empties it and fires `input` then `change`; none without the attribute, read-only, or disabled; required, form reset, and script-set values. |
| [select.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/select.html) | `clearable` reflects on a select; Delete and Backspace take a drop-down back to its empty option, which may be disabled, and fire `input` and `change` once; no button without an empty option; a list box is deselected, also with its button. With `appearance: base-select`, a click between the author's content and the arrow clears and opens no picker. |
| [files.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/files.html) | In a `multiple` file control the arrow keys move the active file, and Delete or Backspace removes it alone, then the next is active; with no active file they clear every file; `beforeinput` carries the files about to go and can keep one; the active file resets on blur and when script sets the files; nothing without `clearable`. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/events.html) | For each kind of control, the attributes of `beforeinput`, `input`, and `change`, what the control holds when each fires, and a listener that disables, empties, or changes the control in between. Script, a form reset, and a click or key press that script dispatches fire nothing. |
| [pointer.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/pointer.html) | Where the button is: one button, inside the content box, on the left in right-to-left text, at the bottom in vertical text. A click on it doesn't move the text cursor or open a picker, and a press or release elsewhere doesn't clear. |
| [click-hides-button.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/click-hides-button.html) | A click listener that empties or disables a file control, or removes the attribute, leaves the file picker closed and nothing cleared. A `beforeinput` listener that changes the type stops the removal of a file. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/keyboard.html) | The button is not a tab stop, the editing keys of a text control are unchanged, and a clear is one undo step (a "should", which gives PRECONDITION_FAILED where it isn't). |
| [slot.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/slot.html) | Text is laid out before the slot, which stays when the button goes, so the box keeps its size. |
| [styling.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/styling.html) | `::clear-icon`: the selectors, `:hover`, `display: none`, and its inline size as the width of the slot. |
| [file-list.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/file-list.html) | `::file-list` and `::file-item`, the box that grows with the list, and clicks on the remove buttons. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/accessibility.html) | The button doesn't add to the control's accessible name. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/examples.html) | The spec's examples. |
| [clearable-pseudo.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/clearable-pseudo.html) | `:clearable`: every kind of control, as its value, `disabled`, `readonly`, the attribute, and `type` change, with and without focus; and `::clear-icon` while the button isn't shown. |
| [reftests/](https://github.com/arronei/HTML-Additions/tree/main/clearable-attribute/tests/reftests) | How it looks, against a reference: the kept slot, the place and the color of `::clear-icon`, that a page can't make it visible while the button isn't shown, and the cross of a `base-select` between the selected option and the arrow. |

`clear.html`, `file.html`, `textarea.html`, and `select.html` also check that a clear first fires a cancelable `beforeinput` with the input type
`deleteContent`, and that canceling it keeps the content and fires nothing more.

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and follow
their steps. Each one checks first that the browser has the feature, and fails at once, with its buttons disabled, if not.

| Test | What it checks |
| --- | --- |
| [manual/add-files-manual.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/manual/add-files-manual.html) | Picking files again, or dropping one, on a `multiple clearable` file control adds them after the files already listed, fires `input` and `change` but no `beforeinput`, and skips a file that is already in the list. |
| [manual/rendering-manual.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/manual/rendering-manual.html) | The cross and its hover color, its place beside a select's arrow and the browser's own parts, the file list, the spec's styling examples, and forced colors. |
| [manual/interaction-manual.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/manual/interaction-manual.html) | No picker opens, a partly filled date can be cleared, a finger can hit the cross, and undo. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/manual/assistive-technology-manual.html) | The button, the file list, and the active file in the accessibility tree. |

## Notes

The tests find the clear button by position: 8 pixels inside the control's inline-end edge, which is inside the
1em slot the spec gives the button at the tests' 16px font. A drop-down select's cross is just before its arrow, whose
width differs between browsers, so the select tests use the keyboard, and click the cross only with
`appearance: base-select`, where the page sets the width of the arrow. The file list tests set the height of the rows, so
that they can click the remove buttons. The button is in the user agent's shadow tree, which `testdriver.js` can't reach, so
its accessible name is in a manual test.

`getComputedStyle()` isn't used on `::clear-icon`: Chromium returns the control's own style for such a pseudo-element, and the
spec doesn't say what it should return.
