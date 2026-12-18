# Clearable attribute: tests

Conformance tests for the [Clearable Attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it. All but the first use `testdriver.js` to click and press keys.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/idl.html) | `clearable` is a member of `HTMLInputElement` and reflects the boolean attribute, in every state. |
| [clear.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/clear.html) | Clicking the clear button of a text control empties it, fires `input` then `change`, which bubble, and focuses it. No button without the attribute, on an empty, read-only, or disabled control, or for `click()`; a required control keeps it; it is on the left in a right-to-left control; it follows script-set values, form reset, and the attribute being added and removed. |
| [types.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/types.html) | The button clears each state the attribute applies to, from search to datetime-local, and does nothing on a range or a checkbox. The box is the same size with and without the button, and no wider than a plain control. |
| [file.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/file.html) | The button removes a file control's files, all of them when it is `multiple`; Delete and Backspace do the same; a control without the attribute, or disabled, keeps its files. |
| [textarea.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/textarea.html) | `clearable` reflects on a textarea; the button, at the top of the slot, empties it and fires `input` then `change`; none without the attribute, read-only, or disabled; required, form reset, and script-set values. |
| [select.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/select.html) | `clearable` reflects on a select; Delete and Backspace take a drop-down back to its empty option, which may be disabled, and fire `input` and `change` once; no button without an empty option; a list box is deselected. |
| [files.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/files.html) | In a `multiple` file control the arrow keys move the active file, and Delete or Backspace removes it alone, then the next is active; with no active file they clear every file; `beforeinput` carries the files about to go and can keep one; the active file resets on blur and when script sets the files; nothing without `clearable`. |

`clear.html`, `file.html`, `textarea.html`, and `select.html` also check that a clear first fires a cancelable `beforeinput` with the input type
`deleteContent`, and that canceling it keeps the content and fires nothing more.

## Manual tests

A script can't choose files in a file picker. This page is in WPT's manual test format: open it in the browser and
follow its steps.

| Test | What it checks |
| --- | --- |
| [manual/add-files-manual.html](https://github.com/arronei/HTML-Additions/blob/main/clearable-attribute/tests/manual/add-files-manual.html) | Picking files again on a `multiple clearable` file control adds them after the files already listed, fires `input` and `change` but no `beforeinput`, and skips a file that is already in the list. |

## Notes

The tests find the clear button by position: 8 pixels inside the control's inline-end edge, which is inside the
1em slot the spec gives the button at the tests' 16px font. The button's accessible name is in the user agent's
shadow tree, which `testdriver.js` can't reach, so no test covers it. A drop-down select's button sits beside its arrow, at a
place that differs between browsers, so the select tests use the keyboard. So do the
file list tests: where each file's remove button is drawn is up to the browser.
