# Pending forms polyfill

A working JavaScript implementation of [Pending Forms](../spec/index.bs). It exists to show that the spec's behavior can
be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [pending-forms.js](pending-forms.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `singlesubmit` natively. |
| [demo.html](demo.html) | The spec's examples, running live against a pretend slow server. |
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

Open `test.html` in a browser. All 7 tests pass in Chrome. The conformance tests in [tests/](../tests/) pass with the
polyfill too, 28 of 28: run `node tools/run-tests.mjs --polyfill pending-forms` from the repository root.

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

1. **`:submitting` is an attribute.** The polyfill sets `data-submitting` on the form and the button. It translates
   `:submitting` in `<style>` elements and in selectors that script passes to `matches()`, `closest()`, and
   `querySelector()`. Linked style sheets have to use `[data-submitting]`.
2. **Downloads and 204 responses.** The browser fires no event when they end a navigation. In Chrome the polyfill watches
   `:navigation-source` instead. In a browser with neither that nor the Navigation API, only a new page, or a time limit
   on the attribute, unblocks the form.
3. **Other targets.** Script can't watch a new tab, so a form that opens one stops submitting after a second. A form that
   targets a frame stops when the frame loads; if the frame gets no new document, the form stays submitting.
4. **The message** is an element in the page, `.singlesubmit-message`, in English, and it goes away after five seconds.
5. **Stopped clicks.** The polyfill ignores a press in a `click` listener on `window`. If the page stops the click's
   propagation, or the form has no submit button, constraint validation runs before the submission is ignored.
6. **Timing.** For a user's submission that script cancels, the form can start submitting before the last `submit`
   listener has run.
7. **Assistive technology.** Blocked buttons aren't exposed as unavailable.
8. **Shadow trees.** A click inside a shadow tree reaches the polyfill with its host as the target, and `submit` events
   don't leave the tree, so forms in shadow trees aren't supported.
