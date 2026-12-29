# `clearable` polyfill

A working JavaScript implementation of [The Clearable Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [clearable-attribute.js](clearable-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `clearable` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live. The [native demo](../demo/) checks a browser's own implementation, with no polyfill. |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="clearable-attribute.js"></script>

<label>City <input type="text" name="city" clearable></label>
```

The script listens on `document` and watches it for changes, so controls added later work without any setup. It can
be loaded with the [rating input polyfill](../rating-input/polyfill/), in either order; each leaves the other's
controls alone.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom clearable-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 15 tests pass in Chrome. Without the script tag, 14 fail. The conformance tests in [tests/](../tests/) also
run with the polyfill: 186 of 261 pass, and the 75 listed in [expected-failures.json](expected-failures.json) fail. 41 are
limits of script, 27 are gaps that a script could close, and 7 are bugs; [REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-results)
labels each one. Run `node tools/run-tests.mjs --polyfill clearable-attribute` from the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The `clearable` attribute | `STATES`, `state`, `applies`, `isEmpty`, `isMutable`, and `shown` |
| 2.1 Clearing | `clearTheControl`; the `mousedown`, `click`, and `keydown` listeners; `buttonUnder` |
| 2.2 A list of options | `isListBox` and `emptyOption` |
| 2.3 Several files | `hasFileList`, `drawTheFileList`, `removeAFile`, `active`, and the arrow keys in the `keydown` listener |
| 2.3.1 Adding files | `remembered`, `sameFile`, and `addThePickedFiles` |
| 2.4 The `clearable` IDL attribute | the `clearable` accessors |
| 3 Rendering and styling | the `@layer` style sheet, `cross`, `refresh`, and `overSlot` |

## How it works

A form control can't have a button as a child, so the polyfill can't put a real one inside it. It draws one:

- **The slot** is extra `padding-inline-end` on every clearable control, there whether or not the cross is. A
  textarea's cross is at the top of it. A drop-down select draws its arrow in the same padding, so its slot is twice
  as wide and the cross is in the half away from the arrow.
- **The cross** is an SVG `background-image` at the inline-end edge, on controls marked `data-clear-shown`. The
  polyfill sets and removes that attribute as the value changes: on `input` and `change`, when script sets `value`,
  `valueAsNumber`, `valueAsDate`, `files`, or `selectedIndex`, on a form reset, when a select's options change, and
  when `clearable`, `type`, `readonly`, `disabled`, `multiple`, or `size` change.
- **A click** whose position is over the slot is taken as a click on the button. The press before it is canceled, so
  the text cursor doesn't move and a file picker doesn't open.
- **A file list** can't be drawn inside a file control, so it is a `<ul data-clear-files>` placed after the control,
  with a real `<button>` for each file. The active file's item has `data-active`.
- A search field's own cancel button is hidden while the control has the attribute, so there is one cross.

## Where the polyfill differs from the spec

1. **The box.** The slot is padding added to the control, not space inside its content box, so a clearable control
   whose width is not set with `box-sizing: border-box` is about 1.25em wider than a plain one. An author's own `padding`
   on the control replaces the slot's, and a click anywhere in that padding clears.
2. **Styling.** There is no `:clearable`, `::clear-icon`, `::file-list`, or `::file-item`. An input that shows its cross has
   `data-clear-shown`, which can stand in for `:clearable`. Style `ul[data-clear-files]`, its
   `li`s, and their `button`s instead. The cross is always a grey ✕; `input[data-clear-shown]` can restyle the
   `background-image`, and `input[data-clear-hover]` matches while the pointer is over the slot.
3. **Accessibility.** The button isn't in the accessibility tree. A screen reader user clears the control with the
   keyboard, as without the polyfill.
4. **Partial entries.** A date control with only the day typed, or a number control holding text that isn't a
   number, has an empty `value`, so the polyfill shows no cross. `validity.badInput` would tell it; it doesn't look.
5. **Undo.** Clearing sets the value by script, which empties the control's undo history. The spec asks for clearing
   to be one undoable step.
6. **Events.** `beforeinput`, `input`, and `change` are dispatched by script, so their `isTrusted` is false. The `click` event on
   the control has its default action prevented. The polyfill clears from a `click` listener on the window, so that the page's
   listeners can cancel the click first. A listener that the page adds to the window after the polyfill runs too late for that.
7. **Timing.** Controls added to the page and attribute changes are seen a microtask late, a form reset a task late.
   A control disabled or enabled through a `<fieldset>` is seen when the fieldset's `disabled` attribute changes.
8. **Selects.** A list box gets no cross: its options cover its box. Delete and Backspace clear it. In a select with
   `appearance: base-select` whose padding the author sets, there is no slot. Setting an
   option's `selected` from script isn't seen until the next event on the select.
9. **The file list.** It is an element after the control, not part of its box, so it takes part in the page's
   layout and selectors (`input + *`, `:last-child`), its rows aren't where the spec puts them, and the control still shows "3 files" beside it. It isn't
   tied to the control in the accessibility tree.
10. **Target size.** The tap area is the slot, 1.25em wide, on every device; it isn't enlarged for touch, and
    there is no `::clear-icon` to widen it with. An author's `padding-inline-end` does that instead.
11. **Adding files.** The browser replaces the list before the polyfill hears of a pick, so the polyfill puts the
    earlier files back in a capturing `input` listener. A listener registered on `window` in the capture phase runs
    first and sees only the new files. Files are the same when their name, size, and last modified time match.
12. **Types.** A control whose `type` attribute is not a known keyword, such as `type="foo"`, is a text control, but
   the polyfill skips it, so that it leaves `type="rating"` to the rating polyfill. Controls in shadow roots aren't
   watched.
13. **Writing modes.** Only horizontal text is handled: in a vertical control the cross isn't at the bottom, and the left and
    right arrow keys don't move through a file list.
14. **Bugs.** A `readonly` attribute, which does not apply to a file control, hides its cross. A press on the text that is released
    on the cross clears. So does a click with a position, or a Delete key, that script dispatches. After the user types and then
    clears, `change` fires a second time when the control loses focus. The `clearable` accessors don't throw when called on another kind of element. Where a scrollbar takes up
    space, a click on the cross of a textarea that scrolls does nothing.

## Notes for browser engines

- **Reuse what exists.** The search field's cancel button and the date field's clear button are this button already.
  The attribute turns it on in the other states and makes it the same everywhere.
- **Layout.** Put the slot last in the control's inner flex row, after the spin buttons and the calendar button, and
  keep it when the button is hidden. A drop-down select is the exception: its slot is before the arrow, or before the
  `::picker-icon` with `appearance: base-select`.
- **File controls.** The button empties the file list as `value = ""` does, and Delete and Backspace are new
  keyboard handling for a focused file control.
- **Undo.** Route the clear through the editor, as a delete of the whole content, so that it lands in the undo stack
  with the cancelable `beforeinput` that the spec fires first.
