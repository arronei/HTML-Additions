# HTML Additions

> These proposals are general ideas and musings from many years of working on the
> web platform and its browsers. In that time I have seen features shipped with poor or inadequate decisions, and
> some areas of the platform that never got the love or growth I think they deserve. My ideas may fall short too: they
> may have compatibility problems, or raise security, privacy, accessibility, or other concerns I have not thought of.
> They are here to start or continue a conversation about making the web better for users and developers alike. Please
> treat the specs, polyfills, demos, and tests as exploratory work, the beginning of a future design. I hope some
> of them spark the right conversations and the right implementations in the future.

Proposals for new HTML features. Each proposal has its own folder, with its spec in `spec/`, a polyfill with a
demo and self-checking tests in `polyfill/`, and conformance tests for browsers in `tests/`. The polyfill's page says
how to use it.

Proposals move through three [stages](process/): 0, Proposal; 1, Under consideration by a standards group; and 2,
Complete. Proposals that stop are moved to stage -1, Shelved.

[Daily patches](daily-patch/) from Project Incubator build proposals into a browser so you can try them without a
polyfill.
A proposal with a patch has links in the table's Patch column: **Info** says how to apply and build it, **Diff**
shows its changes side by side, and **Download** saves the `.patch` file.

## Stage 0: Proposal

Written up here, with a spec, a polyfill, a demo, and tests. No standards group is considering them yet.

| Proposal | What it adds | Details | Patch |
| --- | --- | --- | --- |
| [Linked form controls](linked-form-controls/) | A `link` attribute that groups text inputs and selects into one segmented field, such as a phone number or a one-time code. | [Spec](linked-form-controls/spec/) · [Polyfill](linked-form-controls/polyfill/) · [Demo](linked-form-controls/polyfill/demo.html) · [Tests](linked-form-controls/tests/) |  |
| [Collector element](collector-element/) | A `<collector>` element that combines the inputs and selects inside it into one value through a `pattern` template, and validates that value as a whole. | [Spec](collector-element/spec/) · [Polyfill](collector-element/polyfill/) · [Demo](collector-element/polyfill/demo.html) · [Tests](collector-element/tests/) |  |
| [Formatter attribute](formatter-attribute/) | A `formatter` attribute that applies a template, such as `({value})`, to an input's or select's value when the form is submitted.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 49 of 49 tests pass. | [Spec](formatter-attribute/spec/) · [Polyfill](formatter-attribute/polyfill/) · [Demo](formatter-attribute/polyfill/demo.html) · [Tests](formatter-attribute/tests/) | [Info](formatter-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=formatter-attribute)<br>[Results](formatter-attribute/patch/RESULTS.md) · <a href="formatter-attribute/patch/formatter-attribute.patch" download>Download</a> |
| [Relation attribute](relation-attribute/) | A `relation` attribute that relates checkboxes sharing a name: `parent` makes one checkbox check the others and show whether none, some, or all are checked, and `linked` makes checkboxes change together.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 38 of 38 tests pass. | [Spec](relation-attribute/spec/) · [Polyfill](relation-attribute/polyfill/) · [Demo](relation-attribute/polyfill/demo.html) · [Tests](relation-attribute/tests/) | [Info](relation-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=relation-attribute)<br>[Results](relation-attribute/patch/RESULTS.md) · <a href="relation-attribute/patch/relation-attribute.patch" download>Download</a> |
| [Enabledby attribute](enabledby-attribute/) | An `enabledby` attribute that hides and disables an element until the control it names is on: a checkbox or radio button checked, an `<option>` selected, or a field with a value. Dormant fields aren't submitted or validated, and `:dormant` lets authors show them greyed out instead.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 29 of 29 tests pass. | [Spec](enabledby-attribute/spec/) · [Polyfill](enabledby-attribute/polyfill/) · [Demo](enabledby-attribute/polyfill/demo.html) · [Tests](enabledby-attribute/tests/) | [Info](enabledby-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=enabledby-attribute)<br>[Results](enabledby-attribute/patch/RESULTS.md) · <a href="enabledby-attribute/patch/enabledby-attribute.patch" download>Download</a> |
| [Rating input](rating-input/) | An `<input type="rating">` that shows a row of stars, or other symbols, for picking a rating with the mouse or keyboard. It starts with no rating, takes half stars with `step="0.5"`, shows a read-only average with `readonly`, works with `required`, and submits and is exposed like a radio group. `::rating-symbol` changes the symbol. | [Spec](rating-input/spec/) · [Polyfill](rating-input/polyfill/) · [Demo](rating-input/polyfill/demo.html) · [Tests](rating-input/tests/) |  |
| [Autosave attribute](autosave-attribute/) | An `autosave` attribute on `<form>` that keeps a draft of what the user typed across a reload, a crash, or closing the tab, and restores it with a cancelable `restore` event. Passwords, payment fields, one-time codes, and `autocomplete="off"` fields are never saved, and the draft is cleared on a successful submission, a reset, or `form.clearDraft()`. | [Spec](autosave-attribute/spec/) · [Polyfill](autosave-attribute/polyfill/) · [Demo](autosave-attribute/polyfill/demo.html) · [Tests](autosave-attribute/tests/) |  |
| [Range with two thumbs](range-multiple/) | A `multiple` attribute on `<input type=range>` that gives it a low and a high thumb, such as for a price filter: `<input type=range value="20,80" multiple>`. `value` is `"20,80"` and submits as one entry, `values` reads and sets `[20, 80]`, and the thumbs stop at each other. | [Spec](range-multiple/spec/) · [Polyfill](range-multiple/polyfill/) · [Demo](range-multiple/polyfill/demo.html) · [Tests](range-multiple/tests/) |  |
| [Confirm attribute](confirm-attribute/) | A `confirm` attribute on buttons and links that asks the user to confirm in a modal prompt before the action runs: `<button confirm="Delete this file?">Delete</button>`. It holds back submitting (after validation, before `submit`), resetting, invoker commands, popovers, and links, fires `confirm` or `cancel`, and can be styled with `::confirm`.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](confirm-attribute/spec/) · [Polyfill](confirm-attribute/polyfill/) · [Demo](confirm-attribute/polyfill/demo.html) · [Tests](confirm-attribute/tests/) | [Info](confirm-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=confirm-attribute)<br>[Results](confirm-attribute/patch/RESULTS.md) · <a href="confirm-attribute/patch/confirm-attribute.patch" download>Download</a> |
| [Reveal attribute](reveal-attribute/) | A `reveal` attribute for `<input type="password">` that adds a browser button to show and hide the password, keeping the field a password field. The browser hides it again on blur, submit, and page hide, and won't reveal an autofilled value until the user edits it. `input.revealed` with `beforetoggle`/`toggle` events, `::reveal`, and `:revealed`.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](reveal-attribute/spec/) · [Polyfill](reveal-attribute/polyfill/) · [Demo](reveal-attribute/polyfill/demo.html) · [Tests](reveal-attribute/tests/) | [Info](reveal-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=reveal-attribute)<br>[Results](reveal-attribute/patch/RESULTS.md) · <a href="reveal-attribute/patch/reveal-attribute.patch" download>Download</a> |
| [Chart element](chart-element/) | A `<chart>` element that draws a pie, line, bar, or area chart from the `<data>` elements inside it, with `<series>`, `<axis>`, `<figcaption>`, and `<legend>` for series, axis names, the title, and the key. | [Spec](chart-element/spec/) · [Polyfill](chart-element/polyfill/) · [Demo](chart-element/polyfill/demo.html) · [Tests](chart-element/tests/) |  |
| [JSON templates](json-templates/) | A `json` attribute that loads JSON data into a `<template>`, a `template` attribute that renders that template into any element once per item, and a `key` attribute that fills in each element's text and attributes. | [Spec](json-templates/spec/) · [Polyfill](json-templates/polyfill/) · [Demo](json-templates/polyfill/demo.html) · [Tests](json-templates/tests/) |  |
| [Scrollsync attribute](scrollsync-attribute/) | A `scrollsync` attribute that makes scroll containers with the same value scroll together, like the two panes of a side-by-side diff, with `scrollsyncaxis` to limit it to one axis and `scrollsyncmode` to keep the same proportion instead of the same offset. Compare the CSS version, [CSS Scroll Synchronization](https://github.com/arronei/CSS-Additions/tree/main/scroll-sync). | [Spec](scrollsync-attribute/spec/) · [Polyfill](scrollsync-attribute/polyfill/) · [Demo](scrollsync-attribute/polyfill/demo.html) · [Tests](scrollsync-attribute/tests/) |  |
| [Richtext attribute](richtext-attribute/) | A `richtext` attribute for `<textarea>` that makes it a rich text field and keeps it a form control: `<textarea name="body" richtext="markdown" required>`. `value` is the whole content as HTML or GitHub Flavored Markdown, in a canonical, always-sanitized form, so it submits, resets, and validates like any textarea, and `maxlength` and `required` count the visible text. `textarea.format("formatBold")` and `textarea.formats` let a page build its own toolbar, and `richtext-allow` limits the formats. Includes a polyfill. | [Spec](richtext-attribute/spec/) · [Polyfill](richtext-attribute/polyfill/) · [Demo](richtext-attribute/polyfill/demo.html) · [Tests](richtext-attribute/tests/) · [Research](richtext-attribute/RESEARCH.md) |  |
| [Visually hidden content](hidden-visually/) | Two new `hidden` keywords that hide content from sight but keep it in the accessibility tree, replacing the `.sr-only` CSS class: `<span hidden="visually">(opens in a new tab)</span>`, and `hidden="visually-until-focus"` for skip links that appear when focused. Compare the CSS version, [`visibility: visually-hidden`](https://github.com/arronei/CSS-Additions/tree/main/visibility-visually-hidden).<br><br>Chromium patch last verified 2026-12-16 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 16 of 16 tests pass. | [Spec](hidden-visually/spec/) · [Polyfill](hidden-visually/polyfill/) · [Demo](hidden-visually/polyfill/demo.html) · [Tests](hidden-visually/tests/) | [Info](hidden-visually/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=hidden-visually)<br>[Results](hidden-visually/patch/RESULTS.md) · <a href="hidden-visually/patch/hidden-visually.patch" download>Download</a> |
| [Matchvalue attribute](matchvalue-attribute/) | A `matchvalue` attribute that makes a "confirm password" or "confirm email" field invalid until its value equals another control's: `<input type="password" matchvalue="pw">`. A mismatch sets the new `validity.valueMismatch` flag and blocks submission, even when the confirm field is empty, and validity updates as either field changes.<br><br>Chromium patch last verified 2026-12-16 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 43 of 43 tests pass. | [Spec](matchvalue-attribute/spec/) · [Polyfill](matchvalue-attribute/polyfill/) · [Demo](matchvalue-attribute/polyfill/demo.html) · [Tests](matchvalue-attribute/tests/) | [Info](matchvalue-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=matchvalue-attribute)<br>[Results](matchvalue-attribute/patch/RESULTS.md) · <a href="matchvalue-attribute/patch/matchvalue-attribute.patch" download>Download</a> |
| [Highlight attribute](highlight-attribute/) | A `highlight` attribute for `<code>` that names the code's language, such as `<code highlight="js">`, so the browser highlights its syntax without a script library. `::token(keyword)` and 12 other token names restyle each kind of token, `::token(keyword, css)` only one language's, a default theme follows `color-scheme`, and `CSS.highlightLanguages` lists the supported languages (at least HTML, CSS, JavaScript, JSON, and TypeScript). | [Spec](highlight-attribute/spec/) · [Polyfill](highlight-attribute/polyfill/) · [Demo](highlight-attribute/polyfill/demo.html) · [Tests](highlight-attribute/tests/) |  |
| [Image placeholders](placeholder-attribute/) | A `placeholder` attribute for `<img>` and `<video>` that shows a color, a tiny preview such as a `data:` URL, or a built-in `spinner` or `shimmer` until the image loads. It maps to an `image-placeholder` CSS property, which also works for background images, and `::image-placeholder` styles it. | [Spec](placeholder-attribute/spec/) · [Polyfill](placeholder-attribute/polyfill/) · [Demo](placeholder-attribute/polyfill/demo.html) · [Tests](placeholder-attribute/tests/) |  |
| [Note element](note-element/) | A `<note>` element for footnotes and sidenotes, written where they apply: `<p>Text<note>The footnote.</note></p>`. The browser numbers notes within each section, adds a reference mark that links to the note and back, and collects footnotes at the end of the section or in a `<notes>` element. CSS's `float` chooses `footnote`, `sidenote`, `popover`, or `none` (in place), and `list-style-type` picks the marks. | [Spec](note-element/spec/) · [Polyfill](note-element/polyfill/) · [Demo](note-element/polyfill/demo.html) · [Tests](note-element/tests/) |  |
| [Autocurrent attribute](autocurrent-attribute/) | An `autocurrent` attribute for any element, such as `<nav autocurrent>`, that sets `aria-current="page"` on the links inside it that point at the current page, and keeps it up to date as the URL changes, including in single-page apps. `autocurrent="section"` also marks links to the sections the page is in with `aria-current="true"`. An `aria-current` the author sets wins.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 33 of 33 tests pass. | [Spec](autocurrent-attribute/spec/) · [Polyfill](autocurrent-attribute/polyfill/) · [Demo](autocurrent-attribute/polyfill/demo.html) · [Tests](autocurrent-attribute/tests/) | [Info](autocurrent-attribute/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=autocurrent-attribute)<br>[Results](autocurrent-attribute/patch/RESULTS.md) · <a href="autocurrent-attribute/patch/autocurrent-attribute.patch" download>Download</a> |
| [JSON form submission](json-enctype/) | An `application/json` value for `enctype` that makes a form submit a JSON object: names such as `address[city]` and `tags[]` build objects and arrays, number inputs submit numbers, checkboxes submit `true`, and a new `submitunchecked` attribute makes unchecked ones submit `false`. JSON only goes to the form's own origin; elsewhere the form submits as it does today. | [Spec](json-enctype/spec/) · [Polyfill](json-enctype/polyfill/) · [Demo](json-enctype/polyfill/demo.html) · [Tests](json-enctype/tests/) |  |
| [Click-to-load iframes](iframe-poster/) | A `loading="interaction"` keyword and a `poster` attribute for `<iframe>`: the browser shows the poster, the title, and a play button, and loads nothing, with no request to the embed's server, until the user activates it. One click loads the frame and passes the click's user activation in, so a video can start at once. | [Spec](iframe-poster/spec/) · [Polyfill](iframe-poster/polyfill/) · [Demo](iframe-poster/polyfill/demo.html) · [Tests](iframe-poster/tests/) |  |
| [Include element](include-element/) | An `<include src>` element that fetches a fragment of HTML and puts it in the page in place of its fallback children, so static sites can share headers, footers, and navigation without a build step: `#id` in the URL picks one element, `loading="lazy"` and `blocking="render"` control timing, and the fragment is sanitized unless the `unsafe` attribute is set. | [Spec](include-element/spec/) · [Polyfill](include-element/polyfill/) · [Demo](include-element/polyfill/demo.html) · [Tests](include-element/tests/) |  |
| [Format attribute](format-attribute/) | A `format` attribute for `<data>` and `<time>` that shows the value as a number, percentage, currency, unit, date, time, duration, or relative time ("3 hours ago"), such as `<data value="1234.5" format="currency EUR">`. The words follow `lang`, the regional conventions follow the reader, and the element's contents are fallback. | [Spec](format-attribute/spec/) · [Polyfill](format-attribute/polyfill/) · [Demo](format-attribute/polyfill/demo.html) · [Tests](format-attribute/tests/) |  |
| [More built-in commands](builtin-commands/) | New keywords for the `command` attribute on `<button>`: `copy-text`, `share`, `toggle-fullscreen`, `request-fullscreen`, `exit-fullscreen`, `print`, `play-pause`, `play`, `pause`, `toggle-muted`, and `toggle`, `open`, and `close` on `<details>`, so buttons can copy, share, go fullscreen, print, control media, and expand answers without script.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 48 of 48 tests pass. | [Spec](builtin-commands/spec/) · [Polyfill](builtin-commands/polyfill/) · [Demo](builtin-commands/polyfill/demo.html) · [Tests](builtin-commands/tests/) | [Info](builtin-commands/patch/) · [Diff](https://arronei.github.io/HTML-Additions/diff/?patch=builtin-commands)<br>[Results](builtin-commands/patch/RESULTS.md) · <a href="builtin-commands/patch/builtin-commands.patch" download>Download</a> |

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

## Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. They're written in
[web-platform-tests](https://web-platform-tests.org/) format, so they can move into WPT as they are, as `.tentative`
tests until the proposal is adopted:

- Tests that use `testdriver.js` send trusted input, such as key presses, clicks, and pastes, or read the
  accessibility tree.
- A proposal's `tests/resources/` folder has helpers and data that its tests share.

To run them in headless Chrome, with Node 22 or later:

```sh
node tools/run-tests.mjs                # against the browser alone
node tools/run-tests.mjs --polyfill     # against each proposal's polyfill
node tools/run-tests.mjs chart-element  # one proposal, or one file
```

Set `CHROME` to the path of a browser build that implements the proposals. The runner serves this repository itself,
and the stand-ins in [resources/](https://github.com/arronei/HTML-Additions/tree/main/resources) load `testharness.js` from [wpt.live](https://wpt.live/), so it needs a
network connection. With `--polyfill`, or `?polyfill` in a test's URL, each proposal's polyfill loads first. The
polyfills fail some tests, each where their READMEs list a limitation.

To run them in a WPT checkout instead, put this repository inside it, start its server, and open a test:

```sh
git clone https://github.com/web-platform-tests/wpt
git clone https://github.com/arronei/HTML-Additions wpt/html-additions
cd wpt
./wpt make-hosts-file | sudo tee -a /etc/hosts
./wpt serve
# then open http://web-platform.test:8000/html-additions/<proposal>/tests/<test>.html
```

Or run them in a browser with `./wpt run <browser> html-additions/`. Tests that use `testdriver.js` need `./wpt run`.

Scripts for maintaining the proposals, such as the one that regenerates the chart spec's images, are in
[tools/](tools/).

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
