# Fielderror element polyfill

A working JavaScript implementation of [The Fielderror Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [fielderror-element.js](fielderror-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLFieldErrorElement`. |
| [demo.html](demo.html) | The browser's words, an author's words for each kind of problem, a styled form with several fields, and a check made with script. |
| [test.html](test.html) | Self-checking tests for what only the polyfill does. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance tests the polyfill can't pass. There are none. |

## Use it

```html
<script src="fielderror-element.js"></script>

<label for="email">Email</label>
<input id="email" name="email" type="email" required>
<fielderror for="email" match="valueMissing">Enter your email address.</fielderror>
<fielderror for="email"></fielderror>
```

Load it in the `<head>`, before other scripts.

## Run the tests

Open `test.html` in a browser. All 7 tests pass in Chrome. `node tools/run-tests.mjs --polyfill fielderror-element` runs
the conformance tests against the polyfill, and all 31 pass.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `for` attribute | `reportedControl` |
| 2.2 The `match` attribute | `matchesTheProblems` |
| 3.1 When a control has a problem to report | `hasAProblemToReport`, `reportRequested`, `pressed` |
| 3.2 Which element shows | `findTheReportingElement`, `isReporting` |
| 3.3 What it shows | `hasItsOwnMessage`, `update` |
| 3.4 The browser's bubble | the `invalid` listener, `finishReporting`, and the `reportValidity()` wrappers |
| 4 Rendering | `toNative`, `rewriteStyles`, `style` |
| 5 The DOM interface | `HTMLFieldErrorElement` |
| Accessibility considerations | `describe`, `undescribe` |

## Where the polyfill differs from the spec

1. **The browser's message is generated content,** a `::before` box, so it can't be selected, and an author's own
   `fielderror::before` replaces it. The language of the message isn't marked.
2. **It writes attributes.** `data-reported` and `data-fielderror-message` on the element, an `id` if it has none, and
   `aria-describedby` and `aria-invalid` on the control while its message shows.
3. **The bubble is stopped by canceling the `invalid` event,** after the page's own listeners on the control. A page that
   looks at `defaultPrevented` later sees it.
4. **When one submission has several problems, there is a bubble only if the first control with a problem has no
   message.** The spec leaves the choice of control to the browser.
5. **Nothing is announced when a message appears after the user leaves a field.** It is read when they return to it. The
   spec asks browsers to announce it.
6. **`:reported` works in `<style>` elements and script, not in linked style sheets.** Use `[data-reported]` there.
7. **Shadow trees aren't watched.** `control` works in them, but messages don't show.
8. **Changes to the markup show a moment late,** and some changes made by script, such as setting `selected` on an
   `<option>`, show at the next event.
