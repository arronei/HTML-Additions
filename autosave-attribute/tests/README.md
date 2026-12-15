# Autosave attribute: tests

Conformance tests for the [Autosave attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/frame.js` loads each form in an iframe, and comes back to it later by removing the frame and loading the
same markup in a new one, as closing a tab and opening the page again does. The tests type with `testdriver.js`,
because only changes the user makes count. With `?polyfill`, each frame loads the polyfill too. Tests that submit a
form send it to `resources/submitted.html` for a successful response.

| Test | What it checks |
| --- | --- |
| [clearing.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/clearing.html) | Resetting the form, `clearDraft()`, and submitting with `requestSubmit()` or `submit()` clear the draft, and closing the page afterward doesn't save it again. A canceled reset, a canceled submission, `clearDraft()` on a form with another key, and a submission whose response is a 404 keep it. Typing after `clearDraft()` saves a new draft. |
| [exclusions.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/exclusions.html) | Password inputs, hidden inputs, controls without a name, and controls whose autocomplete is `off`, `current-password`, `new-password`, `one-time-code`, or a `cc-` token (in any case, with section and billing tokens) aren't saved. Other autocomplete tokens are. In a form with `autocomplete="off"`, only controls with their own autocomplete value are saved. Controls belong to their form owner's draft, including through the `form` attribute. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/idl.html) | `autosave` reflects its content attribute on `HTMLFormElement` only, and `clearDraft()` returns `undefined`. |
| [restore.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/restore.html) | Typed text, a checkbox, and a select come back in a new page before `DOMContentLoaded`, after a trusted, bubbling, cancelable `restore` event that fires before any value changes, and followed by `input` and `change` at each restored control. Canceling `restore` leaves the form alone and keeps the draft. Keys are case-sensitive, shared by forms on any page, and match controls by name and by position among saveable controls of that name. Untouched values aren't saved. An empty `autosave` keeps one draft per form on the page, by position. A form inserted after loading is restored when it's inserted, and only once. |

## With the polyfill

`node tools/run-tests.mjs --polyfill autosave-attribute` runs these tests against the polyfill. Two tests fail: the
`restore` event isn't trusted, because script can't fire trusted events, and a 404 response clears the draft, because
script can't see the response to a navigation. See
[the polyfill's notes](../polyfill/#where-the-polyfill-differs-from-the-spec).
