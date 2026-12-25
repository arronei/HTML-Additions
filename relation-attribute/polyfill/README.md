# `relationfor` and `mirror` polyfill

A working JavaScript implementation of [Related Checkboxes](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [relation-attribute.js](relation-attribute.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports `relationFor` natively. |
| [demo.html](demo.html) | The polyfill demo: the spec's examples, running live, plus the examples the spec's images are taken from. |
| [expected-failures.json](expected-failures.json) | The conformance tests in [../tests/](../tests/) that fail with the polyfill, each explained in [Where the polyfill differs from the spec](#where-the-polyfill-differs-from-the-spec). |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="relation-attribute.js"></script>

<input type="checkbox" name="toppings" value="all" relationfor="toppings"> All toppings
<input type="checkbox" name="toppings" value="cheese"> Cheese
<input type="checkbox" name="toppings" value="olives"> Olives
```

The script listens on `document` and watches it for changes, so checkboxes added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless. The tests wait for timers, so give Chrome a time budget:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom relation-attribute/polyfill/test.html | grep -E "PASS|FAIL"
```

All 16 tests pass in Chrome. Without the script tag, 15 fail. The canceled-click test passes either way, because a
browser without support doesn't change the group either.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The `relationfor` attribute, 2.2 The `mirror` attribute | read where they are used: `parentOfGroup`, `isMirror` |
| 2.3 Checkbox groups | `checkboxesWith`, `groupNamed`, `parentOfGroup`, `childrenOf`, `parentOf`, `mirroredCheckboxes`, `countedChildren` |
| 2.4 Nesting | `isMixed`, and the `seen` sets that stop at a cycle |
| 2.5 The IDL attributes | `relationFor` and `mirror` getters and setters |
| 3.1 Updating the parent | `updateTheParent`, `updateTheAncestors`, `updateEveryParent`, `catchUp`, the `MutationObserver` and `reset` listener |
| 3.2 Propagating the checkedness | `checkTheDescendants`, `propagateTheCheckedness` |
| 3.3 Mirrored checkboxes that differ | `bringMirroredCheckboxesIntoStep` |
| 3.4 Activation behavior | the capturing `input` listener, and `fireOnTheOthers` |
| 3.5 The `checked` IDL attribute | the patched `checked` setter |

## Where the polyfill differs from the spec

Each difference says what kind it is: a **limit of script** (impossible in JavaScript), a **polyfill gap** (possible,
not done), or a **polyfill bug** (wrong). The conformance tests in [../tests/](../tests/) that fail with the polyfill
are listed in [expected-failures.json](expected-failures.json), and each is named under the difference that causes it.

1. **Timing** (polyfill gap). A click updates the group before `input` and `change` listeners run, as the spec says, but
   after `click` listeners: the spec updates the parent as soon as a child's checkedness changes, before `click`
   listeners run (a capturing `click` listener on the window could do that). Inserting, removing, or renaming
   checkboxes, or changing their `checked` or `disabled` attribute, updates the parent a microtask late, and a form
   reset updates it a task late. Reading `checked` or `indeterminate` applies a waiting update first, but `matches()`,
   `querySelector()`, and `getComputedStyle()` don't (they could be patched the same way). Expected failures:
   activation.html "a click on a child updates the parent before click listeners run, and again when the click is
   canceled", and updates.html "the parent is updated at once: selectors and style see it without reading checked or
   indeterminate first" and "emptying the element that holds the children removes them one by one". The last is because
   changes made one after another are seen as one, so children that `replaceChildren()` or `innerHTML` removes one by one
   count as leaving together.
2. **Canceled clicks on a child** (polyfill gap). The spec updates the parent when the child toggles and again if the
   click is canceled. The polyfill updates it only once the click goes through. The end state is the same; the state a
   `click` listener sees isn't (difference 1).
3. **Shadow roots** (polyfill gap). The polyfill doesn't watch inside shadow roots.
4. **`indeterminate` set by script** on a parent is replaced after any watched change anywhere in the document, not
   only in that parent's group (polyfill bug).
5. **Events.** The `input` and `change` events at the other checkboxes are dispatched by script, so their `isTrusted`
   is false (limit of script). They fire when the clicked checkbox's `change` event reaches the window. If a listener
   stops that event's propagation, they fire a task later, after `click()` has returned, where the spec fires them
   during the activation behavior (polyfill gap: a `change` listener added to the clicked checkbox itself, during its
   `input` event, would run after the page's own listeners there, and `stopPropagation()` doesn't stop it). Expected
   failures: activation.html "the events at the other checkboxes are trusted events" (limit of script) and "the
   events at the other checkboxes fire before click() returns" (polyfill gap).
6. **Checkboxes that aren't connected** (polyfill gap). In a tree that isn't in the document, setting `checked`
   propagates and updates the parent, but a `click()` on a child, which fires no `input` event there, doesn't update
   its parent: the polyfill only updates parents in the document. Wrapping `click()` would fix it. Expected failure:
   activation.html "a click on a checkbox that isn't connected doesn't propagate, but still updates the parent".
7. **Mirrored checkboxes that differ** (polyfill gap) are brought into step with every other waiting update: a
   microtask after a change to the page, and a task after a reset (difference 1). Until then, a click, which reads
   nothing through the patched `checked` and `indeterminate`, propagates from the state as written: a click on one of
   two copies that were just inserted with different `checked` attributes sets both from the clicked one, where the
   spec first gives both the first one's checkedness. The polyfill brings every set in the document into step each
   time, not only the set that changed, so a parent that is also a mirrored checkbox and its copy are forced back
   into step after any watched change, where the spec leaves them (an open issue there). No conformance test fails
   for these.
8. **A `click` listener that changes the page and then reads the state** (polyfill bug). During a click on the parent,
   if any `click` listener, on the parent or on an ancestor such as `document`, changes the page (for example, appends
   a line to a log) and then reads `checked` or `indeterminate`, the update waiting for that change (difference 1)
   recomputes the parent from its children and undoes the toggle the click has just made. The click then propagates
   that undone state: an indeterminate parent unchecks every child instead of checking them, and an unchecked or
   checked parent's click does nothing at all. A listener that only reads the state does the same right after the
   group is inserted, while the insertion's update is still waiting. A fix for the owner: note the target of the click
   in flight in a capturing `click` listener on the window, skip that checkbox in `updateEveryParent()` until the
   click's activation behavior has run (its `input` event, or the end of the click when it is canceled), and clear it
   then. Expected failure: activation.html "a click on the parent changes the children after click listeners run, and
   only if the click isn't canceled".

## Notes for browser engines

- **Groups.** Reuse the radio button group machinery: the same name, form owner, and tree rules decide the group,
  and the same membership-change hooks decide when to update the parent.
- **Activation.** Propagate in the checkbox's activation behavior, not its pre-activation behavior, so a canceled
  click leaves the group alone.
- **Accessibility.** The parent's indeterminate state is the existing one, so it is already exposed as "mixed". The
  "controls" relation from a parent to its children is new, and the polyfill doesn't provide it: it would have to
  give every child an `id` and write `aria-controls`.
- **Nesting.** Update a group before the group its parent is a child of, and keep a visited set so that a cycle of
  parents ends.
