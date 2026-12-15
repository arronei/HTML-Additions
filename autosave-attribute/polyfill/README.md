# `autosave` attribute polyfill

A working JavaScript implementation of [The Autosave Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [autosave-attribute.js](autosave-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `autosave` natively. |
| [demo.html](demo.html) | The spec's checkout example, running live. Fill it in, reload, and it comes back. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="autosave-attribute.js"></script>

<form action="/order" method="post" autosave="checkout">
  <input name="name">
  <input name="card" autocomplete="cc-number"> <!-- never saved -->
</form>
```

Load the script before the forms, for example in the `<head>`, so it can restore them when parsing ends. Forms added
later are restored when they're inserted. Drafts are kept in `localStorage`, under keys that start with
`autosave-attribute:`.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom autosave-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 9 tests pass in Chrome. Without the script tag, 8 fail. The canceled-restore test passes either way, because a
browser without support also leaves the form alone.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 Autosave keys | `autosaveKeyOfForm` |
| 2.3 Saveable controls | `isSaveableControl`, `autofillFieldName`, `isChanged`, `savedValue` |
| 2.4 Drafts | `storage` (the draft store is `localStorage`) |
| 2.5 Saving a draft | `saveDraft` and the `input` and `change` listeners |
| 2.6 Restoring a draft | `restoreDraft`, `applySavedValue` |
| 2.7 Clearing a draft | `clearDraft` |
| 2.8 The IDL attribute and method | `autosave` getter and setter, `clearDraft()` |
| 3.1 and 3.2 When to restore | `restoreAll`, the `DOMContentLoaded` listener, and the `MutationObserver` |
| 3.3 and 3.4 Reset and submission | the `reset` and `submit` listeners, and the `submit()` wrapper |

## Where the polyfill differs from the spec

1. **Submission** clears the draft as soon as the form is submitted. The spec waits for the response and keeps the
   draft if the server answers with an error, but script can't see the response to a navigation. The conformance
   test for a 404 response fails for this reason.
2. **The `restore` event** isn't trusted: `event.isTrusted` is `false`, because script can't fire trusted events. The
   conformance test for that fails.
3. **Changed controls** are those whose value differs from their default, because script can't read the dirty
   flags. A control the user changed and changed back isn't saved, which restores the same thing.
4. **Changes made by script** are saved only when an `input` or `change` event follows them. The spec saves any
   change to a saveable control.
5. **Inserted forms** are restored a microtask after they're inserted, by a `MutationObserver`, instead of during
   insertion.
6. **User validity** isn't set on restored controls, so `:user-invalid` doesn't match a restored value until the user
   edits it.
7. **Drafts** live in `localStorage`, so the page's own script can read and change them, and they're cleared with the
   rest of the site's storage. The draft lifetime is a week, checked when a form is restored.
8. **Private browsing and sync** follow the browser's rules for `localStorage`, not the spec's rules for drafts.

## Notes for browser engines

- **Storage.** Keep drafts with the storage key's local storage, so that clearing site data, `Clear-Site-Data:
  "storage"`, and partitioning apply without new work. Keep them only in memory in private browsing.
- **Saving.** The dirty value and checkedness flags, and option dirtiness, already say which controls to save. Save
  on a short timer after a change, and flush pending drafts in the unloading document cleanup steps.
- **Restoring.** Restore parser-inserted forms just before `DOMContentLoaded`, after any session history state is
  restored, and other forms in their post-connection steps. Fire `input` and `change` as autofill does.
- **Submission.** Carry the form's autosave key and draft store with the navigation, and clear the draft when the
  final response arrives and isn't an error.
