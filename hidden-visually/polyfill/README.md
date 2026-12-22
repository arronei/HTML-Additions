# `hidden="visual"` polyfill

A working JavaScript implementation of [Visually Hidden Content](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [hidden-visually.js](hidden-visually.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the new keywords natively. |
| [demo.html](demo.html) | The spec's examples, running live: a skip link, a link that opens a new tab, an icon button, a custom checkbox, a table heading, and a live region. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<head>
  <script src="hidden-visually.js"></script>
</head>

<a href="/report.pdf" target="_blank">Annual report <span hidden="visual">(opens in a new tab)</span></a>
<a href="#main" hidden="until-focus">Skip to content</a>
```

Load it in the `<head>`, so the content isn't hidden from everyone while the page loads. It's a style sheet and an IDL
attribute, so elements added later work without any setup.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --dump-dom hidden-visually/polyfill/test.html | grep -E "PASS|FAIL"
```

All 10 tests pass in Chrome. Without the script tag, 8 fail. The tests that plain `hidden` still hides, and that
author rules win, pass either way.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2.1 The content attribute | `STATES`, `visuallyHiddenState`; for *revealed* by a popover, the `beforetoggle` listener and `data-popover-open` |
| 2.2 Rendering | the `@layer hidden-visually` style sheet |
| 2.3 The IDL attribute | the `hidden` getter and setter |
| 3.1 Find-in-page | not polyfilled |

## Where the polyfill differs from the spec

1. **Find-in-page** (limit of script) still matches visually hidden text. Script can't change what the browser's find matches, or
   what `window.find()` matches (the proxy that `tests/find-in-page.tentative.html` uses).
2. **Display type.** The browser's own `[hidden] { display: none }` rule still matches the new keywords, so the
   polyfill has to set `display` back. Author rules can't return to an element's natural display without also
   returning to that rule, so the polyfill lists the HTML elements that aren't inline by default. Custom elements
   that the page styles as blocks are shown inline while a `until-focus` element has focus. Visually hidden
   elements are absolutely positioned, so they're blockified either way.
3. **Cascade** (limit of script). The polyfill's rules are in a cascade layer declared before the page's own styles, with no
   specificity, so author rules win as they do over the user agent style sheet. Author rules in an earlier `@layer`
   statement that names `hidden-visually` could change that order, and `revert` in an author rule doesn't return to
   the polyfill's rule, because a script can't add a rule to the user agent origin.
4. **Shadow trees** (polyfill gap). The style sheet is in the document, so it doesn't reach elements inside shadow
   roots. It could be adopted into each shadow root.
5. **Popovers.** Browsers without `ToggleEvent.source` don't say which element opened a popover, so the polyfill
   uses the element that had focus. A popover opened from script while focus is elsewhere doesn't reveal anything.
   The polyfill marks the element with a `data-popover-open` attribute while the popover shows. It keeps one mark
   per element, so when one element opened two popovers, closing either one hides it again (polyfill gap: it could
   count them).
6. **`:revealed`** (limit of script). Script can't add a pseudo-class. The polyfill sets a `data-revealed` attribute
   on each revealed element instead, a moment after the state changes, so author styles can use `[data-revealed]`.
   A rule written with `:revealed` is dropped by browsers without support, so write the two as separate rules.
7. **Focus when the keyword is set** (limit of script). Setting `hidden="visual"` or `hidden="until-focus"` on the
   focused element should leave focus there, because the element is still rendered. In Chromium the element loses
   focus anyway: the browser treats the value as plain `hidden` and blurs the element, and a script can't stop that.
   Set the keyword before the element takes focus, or focus it again afterward.

The conformance tests that fail for these reasons are in [expected-failures.json](expected-failures.json): differences
1, 3 (`revert`), 6 and 7 are limits of script, and 4 and 5 (two popovers) are gaps in this polyfill. None is a known
bug.

The keywords were `visually` and `visually-until-focus` in earlier drafts. The polyfill has the current names only,
as the spec does: the earlier names are unknown values, so plain `hidden`.

## Notes for browser engines

- **Parsing.** Two new keywords of an existing enumerated attribute, `visual` and `until-focus`. The earlier drafts'
  `visually` and `visually-until-focus` are not keywords and must not be kept as aliases; the tests check that. Every place that tests for the Hidden state, or
  for "the attribute is set", needs to skip them, including `[hidden]` in the user agent style sheet.
- **Rendering.** The spec's rule is ordinary CSS. An engine could instead build in a dedicated "visually hidden" box
  that author styles can't undo by accident; that is an open issue.
- **Accessibility.** No new mapping. The element is rendered, so it's in the accessibility tree like any other. Check
  that the 1px clipped box isn't pruned as offscreen or invisible.
- **Find-in-page.** Skip text whose ancestor, or itself, is visually hidden.
