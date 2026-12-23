# `link` attribute polyfill

A working JavaScript implementation of [Linked Form Controls](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [link-attribute.js](link-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `link` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live on the polyfill. Each form shows its submitted entries as you type. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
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

Script can't see everything a browser engine can. Each difference is labelled: **limit of script** (impossible in
JavaScript), **polyfill gap** (possible, not done), or **polyfill bug** (wrong). Differences 1 to 10 are marked
`TODO:` in the code; 11 to 16 were found by the [conformance tests](../tests/), which the polyfill runs with
`node tools/run-tests.mjs --polyfill linked-form-controls`. 19 of their 211 subtests are expected to fail, listed in
[expected-failures.json](expected-failures.json) and, with the same labels, in
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-differences-found-by-the-subtests). Each expected failure is named
below, under the difference that causes it.

1. **Focusability** (limit of script) is approximated with `:disabled`, the `inert` attribute, and
   `checkVisibility()`. No subtest fails.
2. **Picking from a `<select>` drop-down** (limit of script) can't be observed. A change right after an arrow, Page,
   Home, End, or type-ahead key counts as "not picked". A change after a pointer press, Enter, or Space counts as
   picked. No subtest fails.
3. **Events and undo.** The spec queues `input` and `change` as tasks, but the polyfill dispatches them
   synchronously, in the same order. They're untrusted events (limit of script). Distributed edits aren't on the
   browser's undo stack (limit of script for controls that never have focus). Since the values are set by script, the
   browser doesn't fire `change` on blur for the control the user started in or the one that ends up focused, and the
   polyfill doesn't fire it either (polyfill gap: it could remember the controls it changed). Expected failure: "the
   control the user started in, and the one that ends up focused, get their change events when they lose focus".
4. **Input methods** (limit of script). Text committed from an input method composition isn't distributed: its
   `beforeinput` can't be canceled. Automatic advance still happens after `compositionend`. Manual test only.
5. **Autofill spill-over isn't polyfilled** (limit of script). Autofill doesn't fire a cancelable `beforeinput`, and
   browsers generally apply `maxlength` to the filled value before script sees it. Manual test only.
6. **Constraint validation.** Values set by the polyfill don't count as user edits, so `tooLong` and `tooShort` don't
   flag distributed text (polyfill gap for the control that ends up focused, where it could insert the text with
   `execCommand('insertText')`; limit of script for the controls in between). A script can't set a control's user
   validity either, so `:user-invalid` doesn't match a control that was filled without focus (limit of script).
   Expected failures: "distributed text counts as a user edit for minlength" and "a control that distribution fills
   without focusing it has its user validity set".
7. **Joined submission** (polyfill gap) has to work out which control each `FormData` entry came from. Forms that
   contain form-associated custom elements are left unjoined, with a console warning. `new FormData(form, submitter)`
   can mismatch if the submitter's name is also used by a joined group. Expected failures: "a form-associated custom
   element is not linkable, and doesn't stop the controls around it from being joined" and "a submitter that shares
   its name with a joined group keeps its own entry".
8. **Performance** (allowed: not observable). Group lookups scan every `[link]` element on each event. That's fine
   for forms. Cache per event if a page has thousands of linked controls.
9. **No user setting** (limit of script). The spec requires browsers to let users turn automatic advance off. A
   script has no settings page, so the polyfill always advances, unless the page sets
   `<html data-link-auto-advance="off">`. Manual test only.
10. **Delete at the end of a control.** The polyfill sets the next control's value from script, so the deletion
    isn't on that control's undo stack (limit of script: only an edit made in the focused control can be undone, and
    Delete must not move focus). The `beforeinput` and `input` events it fires there are dispatched by script, so
    their `isTrusted` is false (limit of script). A word is approximated as white space and then a run of letters,
    digits, and underscores, not the browser's own word boundaries (polyfill gap: `Selection.modify('extend',
    'forward', 'word')` on a scratch text node, or `Intl.Segmenter` with word granularity, would keep "can't" whole).
    Expected failures: "the deletion Delete makes in the next control can be undone there", "the events Delete fires
    at the next control are trusted", and "word Delete removes from the next control what it removes in a plain
    field: an apostrophe inside a word".
11. **Events that script dispatches** (polyfill bug). The polyfill's listeners don't check `isTrusted`, so a key,
    `beforeinput`, `input`, or `change` event that a page dispatches moves focus and text as the user's would. The
    spec's behavior is for the user's actions only. Expected failures: "key events dispatched by script move nothing
    and delete nothing", "an input event dispatched by script doesn't advance focus", "a beforeinput event dispatched
    by script distributes nothing", and "a change event dispatched by script at a select doesn't advance focus".
12. **Where the joined entry goes** (polyfill bug). The polyfill puts it where the first member that made an entry
    was. When the group's first member is a select with no selected option, the spec still puts it at that member.
    Expected failure: "the joined entry goes where the group's first member is, also when that member is a select with
    no selected option".
13. **Forms that aren't in the page** (polyfill gap). The polyfill listens for `formdata` on `document`, so a form in
    a detached tree or in a document made by script isn't joined. It could wrap the `FormData` constructor. Expected
    failure: "controls in a tree that is not in the page are joined too".
14. **The `link` accessors** (polyfill gap) do no brand check: called on an object that isn't an input or a select
    they don't throw. Expected failures: "the HTMLInputElement link getter and setter throw a TypeError on an object
    that isn't an HTMLInputElement", and the same for HTMLSelectElement.
15. **Keys that cross between controls** (polyfill gap). The polyfill moves focus inside its `keydown` listener on
    `document`, so focus has already moved when the event reaches listeners that run after it. It could note the key
    in its listener and move focus in a task after the dispatch, since at the edge of a value the key's own default
    action does nothing. When Backspace crosses, the polyfill deletes with `execCommand('delete')`, which fires
    `input` and no `beforeinput` in Chromium; it could dispatch one first, as it does for Delete. Expected failures:
    "keydown fires at the control where the key was pressed, before focus moves" and "Backspace at the start of a
    control fires the deletion's beforeinput and input at the previous control".
16. **Pasted line breaks** (polyfill bug). The polyfill removes them before it distributes the text. Chromium turns
    them into spaces in a single-line field, and the spec says the text is taken as the browser normally processes
    it. Expected failure: "pasted line breaks are handled as in a plain field before the text is distributed".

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
