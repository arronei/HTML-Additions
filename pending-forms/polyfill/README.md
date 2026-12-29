# Pending forms polyfill

A working JavaScript implementation of [Pending Forms](../spec/index.bs). It exists to show that the spec's behavior can
be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [pending-forms.js](pending-forms.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `singlesubmit` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live against a pretend slow server. To check a browser's own implementation, use the [native demo](../demo/). |
| [test.html](test.html) | Self-checking tests for what the polyfill does beyond the [conformance tests](../tests/). Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="pending-forms.js"></script>

<form action="/orders" method="post" singlesubmit>
  <button>Place order</button>
</form>
```

Load it before the page's own scripts. It listens on `window`, so forms added later work without any setup.

## Run the tests

Open `test.html` in a browser. All 7 tests pass in Chrome. Of the 194 [conformance tests](../tests/), 134 pass with the
polyfill, 53 are [expected to fail](expected-failures.json), and 7 [depend on timing](varying-results.json). Each belongs to one of the
[differences](#where-the-polyfill-differs-from-the-spec) below. Run `node tools/run-tests.mjs --polyfill pending-forms` from
the repository root.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 Pending submissions | `addPendingSubmission`, `releaseAHold`, and the `pagehide` listener |
| 2.2 When a submission's navigation is over | `releaseWhenTheNavigationIsOver` |
| 2.3 Changes to form submission | the `click`, `submit`, and `formdata` listeners, and `start` |
| 3 The `singlesubmit` attribute | `blocksNewSubmissions` |
| 3.1 The time limit | `timeLimit` |
| 3.2 The browser's message | `reportAnIgnoredSubmission`, `showTheMessage`, and `removeTheMessage` |
| 4 The `:submitting` pseudo-class | `updateSubmittingState`, `toNative`, and `rewriteStyle` |
| 5 Script | the accessors on `HTMLFormElement`, and `waitUntil` |

## Where the polyfill differs from the spec

Each difference that fails a conformance test says which kind it is: a *limit of script* (impossible in JavaScript), a
*polyfill gap* (possible, not done), or a *polyfill bug* (wrong). No failure is a limit of script: where script can't see the end of a
navigation, it can guess, and the tests can't tell. [REQUIREMENTS.md](../tests/REQUIREMENTS.md#expected-failures-with-the-polyfill) lists every subtest
by name.

1. **`:submitting` is an attribute.** *A polyfill gap.* The polyfill sets `data-submitting` on the form and the button. It translates
   `:submitting` in `<style>` elements and in selectors that script passes to `matches()`, `closest()`, and
   `querySelector()`. Linked style sheets have to use `[data-submitting]`. `CSS.supports()` and constructed style sheets don't know `:submitting`, and a
   button keeps the attribute when it moves to another form or changes its type. Fails selector.html ":submitting is a pseudo-class
   without arguments", "whether a button matches follows its form owner and its type", and "a button that moves into another form that is submitting doesn't match there".
2. **Downloads and 204 responses.** The browser fires no event when they end a navigation. In Chrome the polyfill watches
   `:navigation-source` instead. In a browser with neither that nor the Navigation API, only a new page, or a time limit
   on the attribute, unblocks the form.
   - *A polyfill bug.* It looks every 50 ms, so it misses a navigation that ends sooner than that, and **the form stays submitting**: with `singlesubmit`, it is blocked
     until the page is reloaded. This happens with a fast server, with a form that Content Security Policy refuses, and with one submitted while the page goes back. Fails six subtests of
     navigation-over.https.html (204, 205, downloads, `POST`), real-navigations.https.html (204, a download), refused.https.html "a navigation that Content Security Policy refuses ends the submission" and "a navigation that is refused because the page is moving through its history
     ends the submission", and replaced.https.html "another form's submission ends this one's" and "form.submit() submits a form that blocks new submissions, and replaces its navigation".
   - *A polyfill gap.* It can't see the end while the form is out of the document. Fails refused.https.html "a submission ends while its form is out of the
     document".
3. **Other targets.** *A polyfill gap.* Script can't watch a new tab, so a form that opens one stops submitting after a second. A form that
   targets a frame stops when the frame loads; if the frame gets no new document, the form stays submitting. One that targets the page around it is never told. A frame of the same origin could be
   watched, and the others could have a timer. Fails twelve subtests of targets.https.html, refused.https.html "a navigation that sandboxing refuses ends the submission", and targets-tab.https.html
   "a form that opens a new tab is submitting for as long as the response takes".
4. **The message** is an element in the page, `.singlesubmit-message`, in English, and it goes away after five seconds. *A polyfill gap.* Fails message.html "the message isn't in
   the page, moves no focus, and doesn't get in the way".
5. **Stopped clicks.** The polyfill ignores a press in a `click` listener on `window`. If the page stops the click's
   propagation, or the form has no submit button, constraint validation runs before the submission is ignored.
6. **Timing.** *A polyfill gap.* A submission that a user starts and script cancels begins in a task of its own, before the last `submit`
   listener has run or a moment after it. Fails selector.html "only the form and the submit button that was pressed match".
   The seven subtests that depend on timing do so for this reason: five in blocking.html, on the kinds of submit button and Enter, selector.html "the default button matches after Enter in a field", and
   wait-until.html "waitUntil() can be called later in the dispatch of the event".
7. **Assistive technology.** Blocked buttons aren't exposed as unavailable. The message goes only when its button leaves the document, not when it is hidden.
8. **Shadow trees.** *A polyfill gap.* A click inside a shadow tree reaches the polyfill with its host as the target, and `submit` events
   don't leave the tree, so forms in shadow trees aren't supported. Fails blocking.html "a form in a shadow tree works the same".
9. **Submissions without a navigation.** *A polyfill gap.* A submission starts at the `formdata` event. If a `submit` listener removed the form, or the method is `dialog` (in Chrome), there is
   none, and the promises passed to `waitUntil()` are lost. If a `formdata` listener removes the form, the popup is blocked, or the action isn't a valid URL, the form stops submitting up to a second late. Fails
   six subtests of algorithm.html.
10. **Moves within the page.** *A polyfill bug.* `history.pushState()`, `history.replaceState()`, and a move to a fragment while the browser waits for the response end the state,
    because they abort the `signal` of the form's `navigate` event, though the navigation goes on. And a move to a fragment that a `navigate` listener intercepted is over before its handler has finished. Fails three
    subtests of replaced.https.html, and intercept.html "an intercepted move to a fragment lasts until its handler has finished".
11. **Nested submissions.** *A polyfill bug.* If a `submit` listener submits another form before it calls `waitUntil()`, its own promise is lost. Fails wait-until.html "each submit event has its own promises, also
    when one is dispatched inside another".
12. **Durations.** *A polyfill bug.* The polyfill accepts what authors may write, not all that HTML's parser accepts: `.05s`, more than three decimals, lowercase units after `P`, and `T` without `P` are no limit.
    A no-break space counts as white space. Fails five subtests of time-limit.html.
13. **Clones.** *A polyfill bug.* A clone of a form that is submitting copies `data-submitting`, so it matches `:submitting`. Fails blocking.html "a clone of a form that is submitting isn't submitting".
14. **The getters** `singleSubmit` and `submitting` *(a polyfill bug)* don't throw when they are called on something other than a form. Fails idl.html "singleSubmit and submitting are accessors on
    HTMLFormElement only".
15. **A frame that goes away during `submit`.** *A polyfill bug.* If a `submit` listener removes the frame that its form is in, after it passed a promise to `waitUntil()`, the form is submitting until the promise is settled. Fails
    fully-active.html "a submit listener that removes its own frame leaves no submission behind, whatever promise it gave".
