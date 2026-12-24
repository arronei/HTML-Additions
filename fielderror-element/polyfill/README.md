# Fielderror element polyfill

A working JavaScript implementation of [The Fielderror Element](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [fielderror-element.js](fielderror-element.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has `HTMLFieldErrorElement`. |
| [demo.html](demo.html) | The polyfill demo: the browser's words, an author's words for each kind of problem, a styled form with several fields, and a check made with script. |
| [test.html](test.html) | Self-checking tests for what only the polyfill does. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance subtests the polyfill fails today. The list below says why. |
| [varying-results.json](varying-results.json) | Two subtests about taps that fail in most runs and pass in some. See 16 below. |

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
the conformance tests against the polyfill: 166 of the 213 subtests pass, 45 are in
`expected-failures.json`, and 2 are in `varying-results.json`. To check a browser's own implementation, use the [native demo](../demo/), which loads no polyfill.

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

A **gap** is something the polyfill could do and doesn't. A **bug** is something it does wrong. None of the failing
subtests is a limit of script. [REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-differences-found-by-the-subtests) names them.

1. **The browser's message is generated content,** a `::before` box, so it can't be selected, and an author's own
   `fielderror::before` replaces it. The language of the message isn't marked, whoever wrote it, and the message takes the direction of the page, not its
   own. (gap)
2. **It writes attributes.** `data-reported` and `data-fielderror-message` on the element, an `id` if it has none, and
   `aria-describedby` and `aria-invalid` on the control while its message shows. (gap: it could hide them from the page) If the
   author's `aria-describedby` names the element already, it is named twice, and the author's own reference is lost when the
   message goes. (bug)
3. **The bubble is stopped by canceling the `invalid` event,** after the page's own listeners on the control. A page that
   looks at `defaultPrevented` later sees it.
4. **When one submission has several problems, there is a bubble only if the first control with a problem has no
   message.** The spec leaves the choice of control to the browser.
5. **Nothing is announced when a message appears after the user leaves a field.** It is read when they return to it. The
   spec asks browsers to announce it.
6. **`:reported` works in `<style>` elements and script, not in linked style sheets.** Use `[data-reported]` there.
7. **Shadow trees, and trees outside the document, aren't watched.** `control` works in shadow trees, but messages don't show.
   In a tree that was never in the document, an element made by `innerHTML` doesn't have the interface yet. (gap)
8. **Changes to the markup show a moment late,** and some changes made by script, such as setting `selected` on an
   `<option>`, show at the next event. (gap)
9. **White space in an element that shows the browser's message is still displayed,** which can be seen with `white-space: pre`. (gap)
10. **`HTMLFieldErrorElement` can't be extended** with `customElements.define()` (gap), and `createElementNS()` makes an element
    without the interface (bug).
11. **The default styles are an author style sheet,** with no specificity, so `display: revert` in the page goes past them. (gap)
12. **Every message waits while any pointer is pressed,** also when the focus moved for another reason, such as the Tab key. (bug)
13. **After a submission it tries to focus the first control with a problem,** and moves the focus nowhere if that control can't
    be focused. (bug)
14. **`:REPORTED` in capitals isn't recognized, and an element named `fielderror` in another namespace is treated as one.** (bug)
15. **Buttons and custom elements have no user validity.** The polyfill reads it from `:user-invalid`, which never matches them. So when
    their `invalid` event is canceled, or the form has `novalidate`, a submission doesn't show their message. (gap)
16. **There is no wait after a tap.** With a finger, the pointer is released before the focus moves, so the message shows before the `click`
    event and can move the button away. The tap is then lost. (gap) In some runs the focus moves before the polyfill's timer ends the wait, and it works by luck.
17. **In one report, each message shows after its own `invalid` event,** and not all of them after the last one. (bug)
18. **A message with `visibility: hidden` still stops the bubble,** and is still in the description. It should count as hidden, like one
    with `display: none`. (gap)
19. **For a group of radio buttons, the bubble goes only if the message names the button that the browser reports,** usually the first.
    In the spec a message for any button of the group is enough. (gap)
