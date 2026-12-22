# `link` attribute polyfill

A working JavaScript implementation of [Linked Form Controls](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [link-attribute.js](link-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `link` natively. |
| [demo.html](demo.html) | The spec's examples, running live. Each form shows its submitted entries as you type. |
| [test.html](test.html) | Self-checking tests for every normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="link-attribute.js"></script>

<input type="tel" name="phoneNumber" maxlength="3" link="phone">
<input type="tel" name="phoneNumber" maxlength="3" link="phone">
<input type="tel" name="phoneNumber" maxlength="4" link="phone">
<!-- submits phoneNumber=5551234567 -->
```

The script listens on `document`, so controls added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --dump-dom linked-form-controls/polyfill/test.html | grep -E "PASS|FAIL"
```

All 13 tests pass in Chrome. Without the script tag, all 13 fail.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Linkable elements | `isLinkable`, `isTextControl` |
| 2.3 The IDL attribute | `link` getter and setter |
| 2.4 Link groups | `linkGroup`, `nextLinkedControl`, `previousLinkedControl`, `isAvailable` |
| 3.1 Advancing focus | `advanceFocus`, `checkForAutomaticAdvance`, and the `input`, `compositionend`, and `select` `change` listeners |
| 3.2 Distributing text | `distributeText` and the `beforeinput` listener |
| 3.3 Moving between linked text controls | the `keydown` listeners, `deleteBackward`, and `deleteForwardIn` (Delete at the end of a control) |
| 2.4 Link groups (linked collectors) | `collectorGroup`, which asks the collector polyfill for a collector's collected controls |
| 4 Form submission | `joinedGroup`, `joinedValue`, and the `formdata` listener |
| 6 Accessibility (user setting) | `<html data-link-auto-advance="off">` |

## Where the polyfill differs from the spec

Script can't see everything a browser engine can. Each difference below is marked `TODO:` in the code.

1. **Focusability** is approximated with `:disabled`, the `inert` attribute, and `checkVisibility()`.
2. **Picking from a `<select>` drop-down** can't be observed. A change right after an arrow, Page, Home, End,
   or type-ahead key counts as "not picked". A change after a pointer press, Enter, or Space counts as picked.
3. **Events and undo.** The spec queues `input` and `change` as tasks, but the polyfill dispatches them
   synchronously, in the same order. They're untrusted events. Distributed edits aren't on the browser's undo
   stack. Since the values are set by script, the browser may not fire `change` on blur for the control that
   ends up focused.
4. **Input methods.** Text committed from an input method composition isn't distributed. Automatic advance
   still happens after `compositionend`.
5. **Autofill spill-over isn't polyfilled.** Autofill doesn't fire a cancelable `beforeinput`, and browsers
   generally apply `maxlength` to the filled value before script sees it.
6. **Constraint validation.** Values set by the polyfill don't count as user edits, so `tooLong`
   and `tooShort` don't flag distributed text.
7. **Joined submission** has to work out which control each `FormData` entry came from. Forms that contain
   form-associated custom elements are left unjoined, with a console warning. `new FormData(form, submitter)`
   can mismatch if the submitter's name is also used by a joined group.
8. **Performance.** Group lookups scan every `[link]` element on each event. That's fine for forms. Cache per
   event if a page has thousands of linked controls.
9. **No user setting.** The spec requires browsers to let users turn automatic advance off. A script has no
   settings page, so the polyfill always advances.
10. **Delete at the end of a control.** The polyfill sets the next control's value from script, so the deletion
    isn't on that control's undo stack, and a word is approximated as white space and then a run of letters, digits,
    and underscores, not the platform's own word boundaries. The `beforeinput` and `input` events it fires there
    are dispatched by script, so their `isTrusted` is false.

## Notes for browser engines

- **Resolving groups.** Link groups form like radio button groups, keyed by the `link` value instead of
  `name`, and engines can reuse that bookkeeping. Throw a tree's groups away when a `link` attribute or a form
  owner changes, or when a linkable element is inserted, removed, or changes `type` or `multiple`. Groups never
  depend on focus or values.
- **Editing.** Distribution belongs where the engine applies a text insertion to a text control, after
  `beforeinput` and before `maxlength` truncation. Engines already make that same decision there when they
  truncate pasted text. Backspace, Delete, word deletion, and arrow crossing belong in the default handling of those editing commands,
  so a canceled `keydown` stops them.
- **`<select>`.** Automatic advance hooks the picker's commit, meaning the point where a picked option closes
  the drop-down. It must not hook every selection change.
- **Submission.** Only one step changes in "construct the entry list". `FormData`, the `formdata` event, and
  navigation all pick it up.
- **Accessibility.** Expose each linked control's position in its group, and a flows-to relation, to the
  platform accessibility API. Also add a user setting that turns automatic advance off.
