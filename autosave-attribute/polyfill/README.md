# `autosave` attribute polyfill

A working JavaScript implementation of [The Autosave Attribute](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [autosave-attribute.js](autosave-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `autosave` natively. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): the spec's checkout example, running live on the polyfill. Fill it in, reload, and it comes back. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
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

All 12 tests pass in Chrome. Without the script tag, 11 fail. The canceled-restore test passes either way, because a
browser without support also leaves the form alone.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.2 Autosave keys | `autosaveKeyOfForm`, `shadowIncluding` |
| 2.3 Saveable controls | `isSaveableControl`, `autofillFieldName`, `isChanged`, `savedValue`, `pageValue` |
| 2.4 Drafts | `storage` (the draft store is `localStorage`), `waitingEntries` |
| 2.5 Saving a draft | `saveDraft` and the `input` and `change` listeners |
| 2.6 Restoring a draft | `restoreDraft`, `restoreWaitingEntries`, `applySavedValue` |
| 2.6.1 Values the server has changed | the page value check in `restoreWaitingEntries` |
| 2.6.2 Values from session history | `keepOverHistory`, `mayRefill`, `undoHistory`, and the `pageshow` listener |
| 2.6.3 Controls that join the form later | `queueRestoreOfWaitingEntries` and the `MutationObserver` |
| 2.6.4 What the user agent may show | not polyfilled: the polyfill shows nothing |
| 2.7 Clearing a draft | `clearDraft` |
| 2.8 The IDL attribute and method | `autosave` getter and setter, `clearDraft()`, `onrestore` |
| 3.1 and 3.2 When to restore | `restoreAll`, `restoreDocument`, `watch` (for shadow trees), the `DOMContentLoaded` listener, and the `MutationObserver` |
| 3.3 and 3.4 Reset and submission | the `reset` and `submit` listeners, and the `submit()` wrapper |

## Where the polyfill differs from the spec

1. **Submission** clears the draft as soon as the form is submitted. The spec waits for the response and keeps the
   draft if the server answers with an error (a 4xx or 5xx status) or the request fails with a network error, but
   script can't see the response to a navigation. The conformance tests for a 404 response and for a network error
   fail for this reason.
2. **The `restore`, `input`, and `change` events** aren't trusted: `event.isTrusted` is `false`, because script can't
   fire trusted events. The conformance tests for that fail, for the first restore and for controls that join later.
3. **Changed controls** are those whose state differs from a fresh copy of their own markup, because script can't
   read the dirty flags. A control, or a select, that the user changed and then changed back isn't saved, and a
   control that script set to its default value doesn't count as changed when a draft arrives, so the draft
   replaces it. The polyfill could track the user's edits and wrap the setters instead.
4. **Changes made by script** are saved only when an `input` or `change` event follows them. The spec saves any
   change to a saveable control, and a change that leaves no changed control removes the draft. The polyfill could
   wrap the `value`, `checked`, and `selected` setters to see them.
5. **Inserted forms** are restored a microtask after they're inserted, by a `MutationObserver`, instead of during
   insertion, because script has no hook that runs while a node is inserted.
6. **User validity** isn't set on restored controls, so `:user-invalid` doesn't match a restored value until the user
   edits it. Script can't set user validity. The same goes for controls that join later.
7. **Drafts** live in `localStorage`, so the page's own script can read and change them, and they're cleared with the
   rest of the site's storage. The draft lifetime is a week, checked when a form is restored.
8. **Private browsing and sync** follow the browser's rules for `localStorage`, not the spec's rules for drafts.
9. **The autofill field name** is taken from the last token of `autocomplete`, not from HTML's autofill processing
   model. An invalid value, such as `cc-foo` or `shipping off`, gives the default field name `on` in the spec, so the
   control is saved; the polyfill leaves it out.
10. **Option dirtiness**: restoring a `select` sets the chosen option's selectedness only, so the other options stay
    clean, and adding a `selected` attribute to one of them still changes the selection. The spec sets the
    dirtiness of every option. The polyfill could set each option's `selected` to its own value.
11. **The IDL**: `clearDraft()` isn't enumerable, and `autosave` and `clearDraft()` don't check that `this` is a
    form, as Web IDL members do.
12. **Session history**: going back to a page, Chromium puts back the form values it kept in session history after
    `DOMContentLoaded`, so after the polyfill has restored the draft. The spec has the browser do that first, so that
    the draft wins. Script can't change the order, so the polyfill puts the draft's values, and what the user typed
    since, back at `pageshow`, or when the user next edits the form; until then the older values can show. A value that the page's script sets on one of those controls in between, without an
    `input` or `change` event, is lost, because script can't tell it from session history's. A control that the user
    changed back to its default value isn't in the draft (difference 3), so it keeps the value from session history.
    A browser that puts the values back while the page is parsed would make the controls look edited, and the draft
    would then not replace them. The tests ran in Chromium only.
13. **`onrestore`.** Only the IDL attribute works; the `onrestore="…"` content attribute isn't compiled. The IDL
    attribute is on HTML elements, documents, and the window, and not on SVG or MathML elements, which the spec's
    `GlobalEventHandlers` covers too. The polyfill could compile the attribute and define the property on
    `SVGElement.prototype` and `MathMLElement.prototype`.
14. **Controls that join later** are noticed by a `MutationObserver`, so they take their values one task after the
    observer runs, not in a task queued at the moment they join.
15. **Old drafts.** A draft saved by an earlier version of the polyfill has no page values, and is restored without
    the check for values the server has changed.

16. **Closed shadow trees in markup**, with `shadowrootmode="closed"`, are out of script's reach, so forms in them aren't
    saved or restored. Closed ones that script makes with `attachShadow()` after the polyfill has loaded are.

## Expected failures in the conformance tests

[expected-failures.json](expected-failures.json) lists 21 subtests that fail with the polyfill. Each is one of the
differences above. "Limit of script" means script can't do it; "polyfill gap" means it could, and doesn't;
"polyfill bug" means it does something the spec says not to.

| Test | Subtest | Kind | Difference |
| --- | --- | --- | --- |
| clearing.html | a submission whose response is an error (404) keeps the draft | limit of script | 1 |
| clearing.html | a submission whose response is a network error keeps the draft | limit of script | 1 |
| restore.html | restore is trusted | limit of script | 2 |
| restore-values.html | the input and change events after a restore are trusted | limit of script | 2 |
| late-controls.html | the input and change events at a control that joined later are trusted | limit of script | 2 |
| restore-timing.html | a form inserted after the document has loaded is restored before the insertion returns | limit of script | 5 |
| restore-values.html | restored controls get user validity, so :user-invalid and :user-valid match at once | limit of script | 6 |
| late-controls.html | a control that joined later and took a value gets user validity | limit of script | 6 |
| saving.html | a control the user changed back to its default value is still saved | polyfill gap | 3 |
| saving.html | a select the user changed back to its first option is still saved | polyfill gap | 3 |
| restore-values.html | a control that a script set to the value it already had is changed, so the draft doesn't replace it | polyfill gap | 3 |
| saving.html | changes made by script, with no events, are saved | polyfill gap | 4 |
| saving.html | saving a form with no changed control removes its draft | polyfill gap | 4 |
| restore-values.html | restored controls are dirty, so later changes to their content attributes don't change their values | polyfill gap | 10 |
| idl.html | autosave and clearDraft() are Web IDL members of HTMLFormElement | polyfill gap | 11 |
| saving.html | a control that already has the draft's value stays in the draft when it is saved again | polyfill gap | 3 |
| session-history.html | going back to a page, a control that the draft has empty stays empty | polyfill gap | 3, 12 |
| idl.html | the onrestore content attribute is an event handler content attribute | polyfill gap | 13 |
| idl.html | onrestore is on SVG and MathML elements too, which include GlobalEventHandlers | polyfill gap | 13 |
| exclusions.html | a control with the invalid autocomplete value "cc-foo" is saved | polyfill bug | 9 |
| exclusions.html | a control with the invalid autocomplete value "shipping off" is saved | polyfill bug | 9 |

## Notes for browser engines

- **Storage.** Keep drafts with the storage key's local storage, so that clearing site data, `Clear-Site-Data:
  "storage"`, and partitioning apply without new work. Keep them only in memory in private browsing.
- **Saving while loading.** Keep an edit made before the draft is restored pending until it has been.
- **Saving.** The dirty value and checkedness flags, and option dirtiness, already say which controls to save. Save
  on a short timer after a change, and flush pending drafts in the unloading document cleanup steps.
- **Restoring.** Restore parser-inserted forms just before `DOMContentLoaded`, after any session history state is
  restored to their controls (Chromium does that later, in a task), and never restore that state to them afterward.
  Restore other forms in their post-connection steps. Fire `input` and `change` as autofill does.
- **Submission.** Carry the form's autosave key and draft store with the navigation, and clear the draft when the
  final response arrives and isn't an error.
