# Reveal attribute: tests

Conformance tests for the [Reveal attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature, a
  deliberate no-regression guard. Every other subtest fails without the feature, so a pass means the browser does what
  the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline reveal-attribute`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (the button, the keyboard, autofill, switching tabs, spelling, the clipboard, assistive technology). The checks that reveal a password need a click on the page. Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. They
use `testdriver.js` to click, because only a click can reveal a password. Select a test to read it. Each assertion
message says what the spec expects and which section says so. Every subtest that checks that something stays hidden,
is ignored, or is unchanged first shows, in the same subtest, that the feature is there: usually that a password does
show, often a control field revealed by the same click.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/idl.html) | `reveal` reflects its content attribute (with `[CEReactions]`), and `reveal` and `revealed` are Web IDL attributes of `HTMLInputElement` only. `revealed` can be set to true only with transient activation (not with sticky activation alone, once a click's activation is consumed), which it doesn't consume, and only on a connected, enabled password field with `reveal`: every other input type, no attribute, `disabled`, a disabled fieldset (but not its first legend), and a field that isn't connected (but a field in a shadow tree is) stay hidden, without events; read-only and empty fields, `reveal="false"`, and `type="PassWord"` can be revealed. A clone of a revealed field starts hidden. Setting `revealed` converts to a boolean, never throws, and fires nothing when the state doesn't change. `onbeforereveal` and `onreveal` are event handlers on every element (also SVG and MathML), the document, and the window, as IDL and content attributes, and a handler that returns false cancels. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/events.html) | `beforereveal` and `reveal` are `ToggleEvent`s at the input that neither bubble nor are composed, and are trusted. `beforereveal` fires before each change, while the state is still the old one, and can cancel revealing but not hiding; a listener that makes the field unrevealable stops the reveal. `reveal` fires in a task (not a microtask), once per task per element, with the first old state, also `hidden>hidden` and `revealed>revealed`. No `beforetoggle` or `toggle`, also on a field that is a popover. |
| [hiding.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/hiding.html) | The password hides again, at once and with a `reveal` event, on blur (also in a shadow tree), on submit (before `submit` listeners, even when canceled; with `submit()`, before `formdata`; only the submitted form's fields, also through `form=`), on reset, when script sets the value, `setRangeText()`, or a `value` attribute that changes the value, and when the field stops being revealable (attribute removed, type changed, disabled, removed or moved, its form removed). Hiding fires `beforereveal` first, for blur, value, reset, and submit, and when the field can no longer be revealed. The password stays revealed while the user types and deletes, while focus moves between other elements (also of its own form), when the form fails validation before the submit event, for other attribute changes and `type="PASSWORD"`, and for a `visibilitychange` event from script. |
| [listener-exceptions.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/listener-exceptions.html) | An exception in a `beforereveal` listener doesn't stop hiding (from script or on blur), and doesn't cancel revealing. |
| [type.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/type.html) | A revealed field keeps its `type` (IDL and content attribute, `[type=password]`), value, and selection, submits as before, and changes nothing in the DOM. |
| [type-clipboard.https.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/type-clipboard.https.html) | A revealed field copies what a hidden password field copies. It reads the clipboard, which needs a secure context, hence `.https`. |
| [rendering.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/rendering.html) | A revealed value is laid out as its own characters (a value of `W`s is wider than one of `i`s), and obscured again once hidden; other fields stay obscured. A password field without `reveal` is unchanged (the no-regression guard). |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/css.html) | `::reveal` and `:revealed` are supported, `:revealed` matches only inputs whose password shows (and stops when the user agent hides it), author rules with `:revealed` and `::reveal` apply (`::reveal` through `getComputedStyle()`), user action pseudo-classes can follow `::reveal`, and the spec's CSS examples parse. |
| [examples.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/examples.html) | The spec's examples: the IDL example, the "Show password" checkbox (with real clicks), the secure-context listener, and the sign-up form. |

[resources/reveal.js](resources/reveal.js) has the helpers they share.

## Manual tests

The reveal button is drawn inside the field, and no web-exposed or WebDriver API can press it, find it, ask for its
accessible role, or make the browser autofill (WPT's `test_driver.minimize_window()` could hide the page, but this
repository's runner doesn't implement it). These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. Two steps of the assistive technology page check a "should" and a "may", so they are
informational, with no Pass or Fail. The test runner doesn't run them. Each step first checks by
script that the browser has the feature and that its fields start hidden; where it doesn't, as in a browser without
the feature, the step fails at once and its buttons are disabled. A status line under each field shows what script
sees: `revealed`, `:revealed`, focus, and the events at the field.

| Test | What it checks |
| --- | --- |
| [manual/reveal-button-manual.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/manual/reveal-button-manual.html) | The button shows and hides the password without firing `click`, `input`, or `change`; it works from the keyboard and reaching it doesn't hide the password; blur hides; it can't be pressed while the field is disabled; switching tabs hides; an autofilled password can't be revealed until it is edited; `::reveal` and `:revealed` style the button and the field. |
| [manual/password-field-manual.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/manual/password-field-manual.html) | While the password shows: no spell checking, copy and cut as for a hidden password, input methods and autocapitalization keep their password behavior, the browser still offers to save the password, and form history doesn't keep it. |
| [manual/assistive-technology-manual.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/manual/assistive-technology-manual.html) | With a screen reader or the accessibility inspector: the button is a toggle button inside the field, named "Show password", with a pressed state; changes of the state are announced, and a revealed value may be read character by character (both informational). |

## With the polyfill

`node tools/run-tests.mjs --polyfill reveal-attribute` runs these tests against the polyfill. The 37 subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail for three reasons, each explained in the polyfill's
[expected failures](../polyfill/README.md#expected-failures-in-the-conformance-tests):

- **Limit of script** (24): script can't add `::reveal` or `:revealed` (all 8 css.html subtests and 2 in masked.html),
  can't add the `masked-character` property (4 in masked.html), can't fire trusted events, can't unmask a password
  field (so the `type` attribute and other attributes change), and sees DOM mutations only a microtask late (7 "hides
  at once" subtests).
- **Polyfill gaps** (12): the polyfill's own `reveal` setter doesn't hide at once when set to false; `form.submit()`, `setRangeText()`, `setAttribute('type', 'text')`, the `value` attribute, a
  field moved in the document, and focus in shadow trees aren't handled; no Web IDL brand checks; the handlers aren't
  on SVG and MathML elements; the `onbeforereveal` and `onreveal` content attributes aren't compiled.
- **Polyfill bugs** (1): `setAttribute('type', 'PASSWORD')` on a revealed field hides it.
