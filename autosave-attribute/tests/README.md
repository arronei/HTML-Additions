# Autosave attribute: tests

Conformance tests for the [Autosave attribute spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what can't be tested, with the ambiguities found on the way.
- [baseline-passes.json](baseline-passes.json) lists the one subtest that passes in a browser without the feature on
  purpose: a no-regression guard. `node tools/run-tests.mjs --baseline autosave-attribute` checks that every other
  subtest fails there.

| Demo | What it is |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature; each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (reloading the page, quitting the browser, clearing site data, private windows, focus). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's checkout example running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. Select a
test to read it.

`resources/frame.js` loads each form in an iframe, and comes back to it later by removing the frame and loading the
same markup in a new one, as closing a tab and opening the page again does. The tests type with `testdriver.js`,
except where they test changes made by script. With `?polyfill`, each frame loads the polyfill too. Tests that need a
real URL open `resources/page.html` or `resources/form-page.html` (which also runs at another origin, on
`localhost` instead of `127.0.0.1`, and in a sandboxed frame). Tests that submit a form send it to
`resources/submitted.html` for a successful response.

| Test | What it checks |
| --- | --- |
| [clearing.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/clearing.html) | Resetting the form, `clearDraft()`, and submitting with `requestSubmit()`, `submit()`, into another frame, or with the dialog method clear the draft, and closing the page afterward doesn't save it again. A canceled reset, a canceled submission, a submission that constraint validation stops, `clearDraft()` on a form with another key, and a submission whose response is a 404 or a network error keep it. Typing after `clearDraft()` saves a new draft; typing before it isn't saved when the page closes. A submission that navigates to a `data:` URL clears the draft. |
| [exclusions.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/exclusions.html) | Password, hidden, file, image, and button inputs, button and output elements, controls without a name (an `id` doesn't count), and controls whose autofill field name is `off`, `current-password`, `new-password`, `one-time-code`, or any `cc-` token (in any case, with section, billing, and webauthn tokens) aren't saved, and a draft's entries are restored only into saveable controls. Other autocomplete tokens are, and so are invalid autocomplete values, which take the default field name. In a form with `autocomplete="off"`, only controls with their own valid autocomplete value are saved. Controls belong to their form owner's draft, including through the `form` attribute. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/idl.html) | `autosave` reflects its content attribute on `HTMLFormElement` only, with custom element reactions, and `clearDraft()` returns `undefined`; `autosave` is an accessor and `clearDraft()` a method on the prototype, and both are Web IDL members, with brand checks. |
| [keys.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/keys.html) | A non-empty `autosave` shares a draft between pages at different URLs, compared as written; an empty one keys it on the page's URL without its query and fragment, and on the form's index among forms with an empty `autosave`. Two forms with one key both get the draft. The key is read when the draft is saved; a form without the attribute saves nothing. Sandboxed (opaque-origin) documents never save or restore, and another origin has drafts of its own. |
| [restore.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/restore.html) | Typed text, a checkbox, and a select come back in a new page before `DOMContentLoaded`, after a trusted, bubbling, cancelable `restore` event that fires before any value changes, and followed by `input` and `change` at each restored control. Canceling `restore` leaves the form alone and keeps the draft. Keys are case-sensitive, shared by forms on any page, and match controls by name and by position among saveable controls of that name. Untouched values aren't saved. An empty `autosave` keeps one draft per form on the page, by position. A form inserted after loading is restored when it's inserted, and only once. |
| [restore-timing.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/restore-timing.html) | Forms the parser inserts, or a script inserts while loading, are restored when parsing ends, one after another in tree order; a form inserted later, also inside an inserted element, is restored before the insertion returns. A form is restored once, even after a canceled `restore` or when it had no draft at first; not in a document that isn't fully active; not when it gains an `autosave` attribute. Going back to a page, the draft wins over session history, at `DOMContentLoaded` and after the page has loaded. |
| [restore-values.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/restore-values.html) | Radio button groups, a checkbox the user unchecked, `select` with and without `multiple`, values of the wrong kind, values already in place, sanitization, dirty flags after a restore, every value in place before the first `input` event, the order and flags of the `restore`, `input`, and `change` events, trusted events, user validity (`:user-invalid`), and a draft that no control matches. |
| [saving.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/saving.html) | Every saveable input type is saved; so are changes made by script with no events, and a control changed back to its default. A value from the `value` attribute isn't. Navigating away saves; saving replaces the draft, and a form with no changed control removes it; a change to a control that isn't saveable saves nothing. |
| [late-controls.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/late-controls.html) | A control that joins a form after its draft was restored takes its saved value in a later task, with `input` and `change` and no second `restore`: added to an inserted or a parsed form, by gaining a name, or through the `form` attribute. A value the script set is kept; a canceled restore and `clearDraft()` leave nothing waiting; waiting entries are saved again. Uses `testdriver.js`. |
| [stale.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/stale.html) | A control whose value from the page changed since the draft was saved keeps the page's value (an input's `value` attribute, a textarea's content, a select's `selected` option, a value the server now fills in), and the rest of the draft is still restored. Uses `testdriver.js`. |
| [recommendations.optional.html](https://github.com/arronei/HTML-Additions/blob/main/autosave-attribute/tests/recommendations.optional.html) | The spec's "should"s: a draft is saved within a second while the page stays open, and restoring doesn't move focus. A browser that fails these still conforms. |

## Manual tests

What happens when the browser quits, when the site's data is cleared, in private browsing, and with sync has no
web-exposed API. [manual/persistence-manual.html](manual/persistence-manual.html) walks a person through each, in
WPT's manual test format. Its Pass and Fail buttons are disabled in a browser without the feature, where an empty form
would look like a pass.

## With the polyfill

`node tools/run-tests.mjs --polyfill autosave-attribute` runs these tests against the polyfill. Fourteen subtests
fail, as [expected-failures.json](../polyfill/expected-failures.json) lists. Six are limits of script: the `restore`,
`input`, and `change` events aren't trusted (2), a 404 response or a network error clears the draft because script
can't see the response to a navigation (2), an inserted form is restored a microtask late, and user validity can't be
set. Six are polyfill gaps: changes made by script without an event aren't seen (2), a control changed back to its
default isn't saved, restored options aren't all dirty, the IDL members lack Web IDL's enumerability and brand
checks, and going back to a page, state that Chromium restores from session history after `DOMContentLoaded`
overwrites the draft. Two are a polyfill bug: invalid autocomplete values such as `cc-foo` aren't saved. See
[the polyfill's notes](../polyfill/#where-the-polyfill-differs-from-the-spec).
