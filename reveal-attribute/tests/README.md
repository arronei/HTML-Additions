# Reveal attribute: tests

Conformance tests for the [Reveal attribute spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../#tests) says how. They
use `testdriver.js` to click, because only a click can reveal a password. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/idl.html) | `reveal` reflects its content attribute. `revealed` can be set to true only with transient activation, and only on a connected, enabled password field with `reveal`. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/events.html) | `beforereveal` fires before each change and can cancel revealing but not hiding. `reveal` fires a task later, once per task. |
| [hiding.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/hiding.html) | The password hides again on blur, on submit (before `submit` listeners, even when canceled), on reset, when script sets the value, and when the field stops being revealable. |
| [type.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/type.html) | A revealed field keeps its `type`, value, and selection, and submits as before. |
| [css.html](https://github.com/arronei/HTML-Additions/blob/main/reveal-attribute/tests/css.html) | `::reveal` and `:revealed` are supported, and `:revealed` matches while the password shows. |

[resources/reveal.js](resources/reveal.js) has the helpers they share.

## Not covered

These need a browser's own features, so they aren't automated yet:

- Pressing the reveal button itself, and its accessible role, name, and pressed state. The button is inside the
  field, where testdriver can't point at it.
- Hiding when the page is hidden. A test would need to switch tabs.
- Autofilled values that can't be revealed. A test would need the browser to autofill.
- That spelling, input methods, and password managers still treat a revealed field as a password field.
