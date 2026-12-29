# More built-in commands: requirements and tests

Every testable requirement in the [More Built-in Commands
spec](https://arronei.github.io/HTML-Additions/builtin-commands/spec/), section by section, with the subtests that
check it.

It covers explicit "must" and "should" statements and the requirements the spec states as plain declaratives: the
keyword table, the validity rules, the activation behavior, each command's algorithm, the IDL, the accessibility
mappings, and the security answers.

Rows marked "derived" follow from the normative text and the specs it calls into (HTML, Fullscreen, Clipboard, Web
Share) rather than from a sentence of their own.

The introduction, the examples (other than the feature detection), the alternate proposals, and the open issues are
non-normative and aren't rows.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real clicks and key presses through testdriver.js, run by `tools/run-tests.mjs`)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

A test that watches behavior through a second, spec-defined effect says so in its row.

> **Updated 2026-12-22 for the spec change of that day** (commit 62da331): `copy`, `fullscreen`, and `mute` replace
> `copy-text`, `toggle-fullscreen`, and `toggle-muted` (the test file copy-text.html is now copy.https.html); a successful
> copy fires a `copied` event at the button; `exit-fullscreen` and `fullscreen` leave fullscreen when the target is
> "shown fullscreen" (it, or an element inside it, is the fullscreen element); print and share work with no
> `commandfor` attribute. Every row below was checked against the current text. Rows BC-42 to BC-46 are reworded for
> "shown fullscreen", rows BC-81 to BC-95 are new, and the subtests that the change renamed or reversed are in the
> [approval table](#changes-to-existing-subtests-needs-owner-approval).

> **Updated 2026-12-24:** `show-picker`, `step-up`, and `step-down` moved into the spec. Rows BC-96 to BC-108 are new, with
> the files pickers.html and steps.html. The `openable` attribute was in this spec for a short time, and has
> [its own proposal](../../openable-attribute/) now, so its rows, BC-104 to BC-106, and the file openable.html moved to
> [its tests](../../openable-attribute/tests/). The idl.html guard "Other keywords, including Open UI's longer names and later commands, are still
> unknown" now checks `toggle-details`, `share-file`, and `copy-html` in place of `show-picker` and `step-up`.

Summary: 105 requirements.

- **83 covered** (the links `share` builds are seen through the spec's own "should" fallback, which copies them where
  the page can't share; the tests force that case)
- **0 proxy**
- **16 partly** (the share sheet's contents, the print dialog, the announcements, the permission prompt, and the
  accessibility mappings have no web-exposed or WebDriver API, so they are manual; playing with sound from a script
  click depends on the browser's autoplay policy)
- **0 gaps**
- **6 untestable** (an unreachable branch, a read of the clipboard by the user agent, rationale, and editorial or
  authoring statements)

Before the template work the tests had 52 subtests, 12 of which passed in a browser without the feature (they checked
that a command did nothing, which is also what a browser without it does).

After it there were 123; the spec change's own update brought them to 130, and later work to 153; now there are 207
(each case of a loop counts as a subtest), and only 5, deliberate guards, pass without the feature.

With the polyfill, 201 pass; the 6 expected failures are [below](#polyfill-results).

Subtest names are quoted exactly; names built in a loop are shown with the loop's variable, such as
"${keyword} is valid for any HTML element". "(guard)" marks a subtest in [baseline-passes.json](baseline-passes.json).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| BC-1 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | The `command` attribute gains the keywords `copy`, `share`, `fullscreen`, `request-fullscreen`, `exit-fullscreen`, `print`, `play-pause`, `play`, `pause`, `mute`, `toggle`, and `open`, each with its state. | idl.html: "command returns ${keyword}" (19); events.html: "${keyword} is valid for any HTML element" (6), "${keyword} is valid only for media elements" (4), "${keyword} is valid for details elements" (3) | automated | covered |
| BC-2 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | "Each keyword is matched ASCII case-insensitively": any ASCII case matches; Unicode case folding (ſ, ı), a zero-width space, another hyphen character (U+2010, U+2011, U+2212), an underscore or a space in place of the hyphen, or white space around the keyword don't. | idl.html: "command returns ${keyword}", "Only an ASCII case-insensitive match is a keyword", "The setter stores a keyword as given, and the getter returns it in lowercase", "A keyword with another hyphen character, or with white space around it, is not a keyword"; events.html: "Only an ASCII case-insensitive match is a keyword", "The command event carries the lowercased command and the button", "command=\"${attribute}\" with no commandfor attribute fires the command event at the document element" (`PRINT`, `Share`) | automated | covered |
| BC-3 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | "The existing `close` keyword and its Close state gain `details` as a valid target", and `close` still closes dialogs. | events.html: "close is valid for details elements"; details.html: "open and close set one state", "close closes an open details element, with the usual toggle event", "close still closes dialogs" (guard), "close on a dialog still runs the dialog's own steps, with the button's value as the return value" (guard) | automated | covered |
| BC-4 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | "A media element is a `video` or `audio` element." | media.html: "The media commands work on video elements", and the other subtests (on `audio`); events.html: "${keyword} is valid only for media elements" | testdriver | covered |
| BC-5 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | Note: the keywords have no `--` prefix, so they can't collide with custom commands; `--copy` stays a custom command, and the existing keywords are unchanged.<br><br>Only the keywords in the table are added: Open UI's longer names (`copy-text`, `toggle-fullscreen`, `toggle-muted`; #alt-names), `toggle-details` (#alt-details-names), and the later commands (`share-file`, `copy-html`; #later) aren't keywords. | idl.html: "Existing and custom commands are unchanged" (guard), "Other keywords, including Open UI's longer names and later commands, are still unknown" (guard), "command returns close" (guard) | automated | covered (guards) |
| BC-6 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | Copy, Share, the three fullscreen states, and Print "are valid for any HTML element": `div`, `span`, `video`. | events.html: "${keyword} is valid for any HTML element" (9, with the three of BC-97), "Commands for any HTML element aren't valid for SVG or MathML elements" (the `span` positive controls) | automated | covered |
| BC-7 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | Derived: "any HTML element" excludes SVG and MathML elements. | events.html: "Commands for any HTML element aren't valid for SVG or MathML elements" | automated | covered (see ambiguity 2) |
| BC-8 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | Play Pause, Play, Pause, and Mute are valid only when the target is a media element (not `div`, `span`, `img`, `details`). | events.html: "${keyword} is valid only for media elements" (4), "Details and media commands are valid only for their own elements, and other dialog commands aren't added to details" | automated | covered |
| BC-9 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | Toggle, Open, and Close are valid when the target is a `details` element; `toggle` and `open` aren't valid for `dialog`, and no other dialog command (`show-modal`, `request-close`) is added for `details`. | events.html: "${keyword} is valid for details elements" (3), "Details and media commands are valid only for their own elements, and other dialog commands aren't added to details" | automated | covered |
| BC-10 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | "A command that isn't valid for its target does nothing, and no `command` event is fired." | events.html: every "… on a <…>: a command that isn't valid for its target fires no command event" assertion in BC-7 to BC-9; native demo: "Each command fires a command event only at its valid targets" | automated | covered |
| BC-11 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | The steps before the new step "fire the `command` event at the target": a `CommandEvent` whose `command` is the keyword in lowercase and `source` is the button, cancelable, not bubbling, composed (as HTML fires it for every command), fired before the command runs. | events.html: "The command event carries the lowercased command and the button", "The command event for a new keyword is composed, like the event for an existing one"; details.html: "The command event fires before the details element changes"; `assert_command_fired()` in [resources/commands.js](resources/commands.js), used by most subtests | automated | covered |
| BC-12 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | Derived: the user agent fires the event, so `isTrusted` is true. | events.html: "The command event for a new keyword is trusted" | automated | covered |
| BC-13 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | "… and return if it was canceled": for every kind of command, also for a button with no `commandfor` attribute (#no-target, BC-89). | events.html: "Canceling the command event stops the command", "Canceling the command event stops every command whose effect is synchronous" (toggle, open, close, mute, play, pause, play-pause); copy.https.html: "Canceling the command event doesn't copy"; share.optional.https.html: "Canceling the command event doesn't share or copy"; fullscreen.html: "Canceling the command event doesn't request fullscreen"; print.html: "Canceling the command event doesn't print", "Canceling the command event at the document element stops a print button with no commandfor attribute"; media.html: "Canceling the command event stops media commands" | automated + testdriver | covered |
| BC-14 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | "… or the target isn't connected": a listener that removes the target stops the command. | events.html: "A target that a command event listener disconnects runs no command" | automated | covered |
| BC-15 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | The earlier steps are unchanged: a disabled button runs no command, and a submit button with a form owner submits instead. | events.html: "A disabled button runs no command", "A submit button in a form submits instead of running the command" | automated | covered |
| BC-16 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | "The steps that handle custom commands and the popover commands are unchanged", and the new step comes before "the target's command steps, such as a dialog's"; the details row applies only "when target is a `details` element". | details.html: "toggle on a details element that is also a popover opens the details element, not the popover", "close on a dialog still runs the dialog's own steps, with the button's value as the return value" (guard); idl.html: "Existing and custom commands are unchanged" (guard) | automated | covered |
| BC-17 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | "Otherwise, if command is in one of the states in the table below, then run that state's steps given target and element": each state runs its own algorithm. | every subtest in BC-20 to BC-66 that sees a command's effect | automated + testdriver | covered |
| BC-18 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | Note: the button's document has transient activation when the user clicked the button "or pressed a key on it"; "A script that calls `button.click()` without activation gets the event but not the effect", for copying, sharing, fullscreen, and showing a picker (BC-98). | copy.https.html: "A click from script, without user activation, doesn't copy", "Pressing ${label} on the button copies" (Enter, Space); share.optional.https.html: "A click from script, without user activation, doesn't share or copy", "A click from script after the user activation expired doesn't share or copy"; copy.https.html: "A click from script after the user activation expired doesn't copy"; fullscreen.html: "A click from script, without user activation, doesn't enter fullscreen", "request-fullscreen from a click in script requests fullscreen, which fails with fullscreenerror" | testdriver | covered |
| BC-19 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation), [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Notes: whether a command can play media depends on the autoplay policy, as for `play()`, and "when the user activated the button, that policy normally lets the media play with sound". | media.html: "play-pause plays an unmuted element when the user clicks, and pauses it"; native demo: "“Play / pause” plays the tone with sound after a click" | testdriver + manual | partly: a real click plays an unmuted element; whether a click from script may play one depends on the browser's autoplay policy (Chromium lets a frame play once the top page has had any click), so no test can require it to fail |
| BC-20 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 1: without transient activation, return; sticky activation (an earlier click whose transient activation expired) isn't enough. | copy.https.html: "A click from script, without user activation, doesn't copy", "A click from script after the user activation expired doesn't copy" | testdriver | covered |
| BC-21 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.1: a button that targets itself and has a `value` attribute copies that value (an empty one copies nothing, not its label); without one, it copies its text like any element; a button with a value that targets another element, or a target button with a value, copies the target's text. | copy.https.html: "A button that targets itself copies its value", "A button that targets itself with an empty value attribute copies nothing, not its label", "A button that targets itself without a value attribute copies its text", "A button that targets another button copies that button's text, not its value", "A button with a value that targets another element copies the target's text, not its own value" | testdriver | covered |
| BC-22 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.2: an `input` in the Password state (any case of `type`) returns; also #security-privacy, "never copies a password field". | copy.https.html: "Passwords, inputs without text, and empty text are not copied", "Doesn't copy inputs whose value mode isn't "value", passwords in any case, or an empty value" | testdriver | covered |
| BC-23 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.3: an `input` whose value mode is "value" (every such type, an unknown type, `TEXT`), or a `textarea`, copies its current value, not its default value, with its white space as it is (not trimmed). | copy.https.html: "Copies a control's value", "Copies the value of every input whose value mode is "value"", "Copies a control's current value, not its default value", "Copies white space as it is, and copies text that is only white space" | testdriver | covered |
| BC-24 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.4: any other `input` (hidden, checkbox, radio, file, submit, image, reset, button) returns. | copy.https.html: "Passwords, inputs without text, and empty text are not copied", "Doesn't copy inputs whose value mode isn't "value", passwords in any case, or an empty value" | testdriver | covered |
| BC-25 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.5: a `select` copies "the labels of its selected options, in tree order, joined with" LF: an option's `label` attribute or its stripped and collapsed text, options in an `optgroup` too; none selected copies nothing. | copy.https.html: "Copies the labels of a select's selected options, one per line", "Copies a select's selected labels in tree order, from optgroups too, and nothing when none is selected" | testdriver | covered |
| BC-26 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.6: an `output` copies its value (its descendant text content), not its `innerText`. | copy.https.html: "Copies a control's value", "Copies an output element's value, not its innerText" | testdriver | covered |
| BC-27 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 2.7: any other element copies what the get the text steps (`innerText`) return: spaces and line breaks in `pre`, no hidden text, `text-transform`, `<br>`, block and paragraph breaks, and the text content of an element that isn't rendered. | copy.https.html: "Copies an element's rendered text", "Copies only the text the user sees", "Copies what innerText returns, as the user sees it", "A target that isn't rendered copies its text content, as innerText returns" | testdriver | covered |
| BC-28 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 3: "If text is the empty string, return": the clipboard keeps what it had; only the empty string returns, so text that is only white space is copied. | copy.https.html: "Copies white space as it is, and copies text that is only white space", "Passwords, inputs without text, and empty text are not copied", "Doesn't copy inputs whose value mode isn't "value", passwords in any case, or an empty value", "A button that targets itself with an empty value attribute copies nothing, not its label" | testdriver | covered |
| BC-29 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 4: write text to the system clipboard as `text/plain`. | every copy.https.html subtest that expects a copy; they read the clipboard with `readText()` | testdriver | covered |
| BC-30 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 4: "the user agent must not ask for permission"; #security-privacy: copying "skips only the permission prompt". | manual/share-print-manual.html step 3; native demo: "The copy buttons copy the text you see, …" | manual | partly: a prompt is browser UI, and headless Chromium lets `writeText()` through whatever the permission state, so script can't tell a prompt from none |
| BC-31 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy) | Step 4: "If the `clipboard-write` permissions policy doesn't allow the button's document to write to the clipboard, return." | copy.https.html: "Doesn't copy where the clipboard-write permissions policy doesn't allow it" | testdriver | covered |
| BC-32 | [#copy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copy), [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | Step 5: the user agent "should tell the user that the text was copied", and should announce it. | manual/share-print-manual.html step 3; manual/accessibility-manual.html step 5; native demo: "The browser tells you that it copied" | manual | partly: no API reads what assistive technology announces |
| BC-33 | [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | "Copying never reads the clipboard." | — | — | untestable: a read by the user agent itself is invisible to the page |
| BC-34 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 1: without transient activation, return (neither share nor copy); sticky activation isn't enough. | share.optional.https.html: "A click from script, without user activation, doesn't share or copy", "A click from script after the user activation expired doesn't share or copy" | testdriver | covered |
| BC-35 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Steps 4.1: an `a` or `area` with an `href` that parses: `data["url"]` is that URL, parsed against the document's base URL (also one a `base` element sets) and serialized (its own fragment kept). | share.optional.https.html: "share on a link links to the link's own URL", "share uses the document's URL for an element, and its base URL for a link's href" | testdriver | covered through the fallback: `data["url"]` reaches script only when the page can't share and the user agent copies it (BC-40), so the file forces that with `web-share 'none'` (BC-41) and reads the copied link |
| BC-36 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 4.2: `data["text"]` is the link's text, with white space stripped and collapsed, if not empty. | manual/share-print-manual.html step 2; native demo: "“Share the spec link” shares the spec's URL and the text “The spec”" | manual | partly: the text reaches only the share sheet |
| BC-37 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 5: otherwise (including an `a` with no `href` or one that doesn't parse, an element other than `a` or `area` with an `href` attribute, and the `html` element of a button with no `commandfor`), the document's URL (not its base URL) with its fragment set to the target's `id`, replacing any fragment; to null when there is no `id` or it is empty. | share.optional.https.html: "share on an element links to the page's URL with the id as the fragment", "share on an element without an id links to the page's URL with no fragment", "share on an a element without a valid href links to the page's URL with the id as the fragment", "share on an element that isn't a or area ignores its href attribute", "share uses the document's URL for an element, and its base URL for a link's href", "share with no commandfor attribute shares the page" | testdriver | covered through the fallback, as BC-35 (see ambiguity 16) |
| BC-38 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 5.3: `data["title"]` is the document's title. | manual/share-print-manual.html step 1; native demo: "“Share this section” shares …" | manual | partly: the title reaches only the share sheet |
| BC-39 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 6: where the user agent can share from the document, it shares `data` as `navigator.share()` does, with the button's activation. | manual/share-print-manual.html steps 1–2; native demo: the share rows | manual | partly: the share sheet can't be inspected |
| BC-40 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share) | Step 7: otherwise the user agent "should write `data["url"]` to the clipboard, as in copy the text of an element", so the `clipboard-write` policy applies, "tell the user that the link was copied", and fire a `copied` event at the button (BC-87). | share.optional.https.html: every subtest, and "The copied link respects the clipboard-write permissions policy"; telling the user: manual/share-print-manual.html steps 1 and 7 | testdriver + manual | covered (the copy; the message is manual) |
| BC-41 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share), [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | Whether the page can share includes the `web-share` permissions policy: where it is `'none'`, the command doesn't share. | share.optional.https.html: every subtest (each frame has `allow="web-share 'none'"` and expects the fallback) | testdriver | covered (on a platform with a share sheet, a browser that ignored the policy would share instead of copying, and fail) |
| BC-42 | [#shown-fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#shown-fullscreen) | "An element is shown fullscreen when its node document's fullscreen element is the element itself or one of its shadow-including descendants": also an element in a shadow tree inside it, and an element two levels down; not when the fullscreen element is around the target or beside it; in a frame, the frame's document is the one checked. | fullscreen.html: "exit-fullscreen and fullscreen leave fullscreen when an element inside the target is fullscreen", "exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it", "exit-fullscreen and fullscreen leave fullscreen when the fullscreen element is in a shadow tree inside the target", "exit-fullscreen does nothing on a target beside the fullscreen element", "fullscreen in a frame enters and exits fullscreen for the frame's document"; native demo: "“Exit” and “Toggle”, aimed at the player, leave fullscreen when the clip inside it is fullscreen" | testdriver | covered |
| BC-43 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Step 3: Exit Fullscreen, or Fullscreen while the target is shown fullscreen, exits fullscreen for the document, with no activation needed. | fullscreen.html: "fullscreen enters and leaves fullscreen", "request-fullscreen and exit-fullscreen", "exit-fullscreen and fullscreen leave fullscreen when an element inside the target is fullscreen", "exit-fullscreen and fullscreen exit fullscreen without user activation", "fullscreen in a frame enters and exits fullscreen for the frame's document", "exit-fullscreen and fullscreen leave fullscreen when the fullscreen element is in a shadow tree inside the target" | testdriver | covered |
| BC-44 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Step 3: Exit Fullscreen while the target isn't shown fullscreen does nothing ("if shown is true"). | fullscreen.html: "exit-fullscreen does nothing when the target isn't fullscreen", "exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it", "exit-fullscreen does nothing on a target beside the fullscreen element"; native demo: "exit-fullscreen does nothing when its target isn’t fullscreen" | testdriver | covered |
| BC-45 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Step 4: Request Fullscreen, or Fullscreen while the target isn't shown fullscreen, requests fullscreen for the target "as `requestFullscreen()` does": it enters after a click, also while another element that isn't inside the target is fullscreen, and from a click in script fails with `fullscreenerror`. | fullscreen.html: "fullscreen enters and leaves fullscreen", "request-fullscreen and exit-fullscreen", "fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level", "A click from script, without user activation, doesn't enter fullscreen", "request-fullscreen from a click in script requests fullscreen, which fails with fullscreenerror" | testdriver | covered |
| BC-46 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Step 4: "If document's fullscreen element is not target": Request Fullscreen on the fullscreen element itself does nothing (no second request, no `fullscreenerror`); on a target that is shown fullscreen only through an element inside it, it does request fullscreen for the target. | fullscreen.html: "request-fullscreen does nothing when its target is already fullscreen", "request-fullscreen on a target with a fullscreen element inside it requests fullscreen for the target itself", "request-fullscreen from a click in script still requests fullscreen when only an element inside its target is fullscreen" | testdriver | covered (see ambiguity 17) |
| BC-47 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Note: targeting the `html` element shows the whole page fullscreen. | fullscreen.html: "fullscreen on the html element shows the whole page fullscreen" | testdriver | covered |
| BC-48 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen), [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | Note: "The `fullscreen` permissions policy … appl[ies] as [it does] to `requestFullscreen()`." | fullscreen.html: "request-fullscreen fails where the fullscreen permissions policy doesn't allow it" | testdriver | covered |
| BC-49 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Step 4: "ignore the promise it returns": a request that fails reports no `unhandledrejection`. | fullscreen.html: "A request-fullscreen that fails reports no unhandled rejection" | testdriver | covered (see ambiguity 10) |
| BC-50 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Step 1: an `iframe` target with a content navigable prints that navigable's active document, not the page, whatever its origin (#security-privacy: as "print frame" does). | print.html: "print on an iframe prints the frame's document, not the page", "print on a cross-origin iframe prints the frame's document"; manual/share-print-manual.html step 5 | testdriver + manual | covered |
| BC-51 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Step 1: … "whose content navigable is not null"; an `iframe` without one prints the button's document. | — | — | untestable: a connected `iframe` in a fully active document always has a content navigable, and a button in a document that isn't fully active has no activation behavior |
| BC-52 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Step 2: any other target prints the button's node document; the `html` element prints the page (#example-print), whether a `commandfor` attribute names it or the button has none (#no-target). | print.html: "print on an element prints the button's whole document", "print on the html element prints the page", "print with no commandfor attribute prints the page" | testdriver | covered |
| BC-53 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Step 3: "Run the printing steps … as `print()` does", which fire `beforeprint` and "already respect sandboxing": a frame sandboxed without `allow-modals` doesn't print. | print.html: every subtest (it watches `beforeprint`), "print on an iframe sandboxed without allow-modals prints nothing" | testdriver | covered |
| BC-54 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Note: "The command always prints a whole document, like `window.print()`", not only the target (#alt-print-target). | manual/share-print-manual.html steps 4–6; native demo: "“Print this page”, which has no commandfor attribute, prints the whole page; “Print the invoice” only the frame" | manual | partly: what the print dialog lays out can't be inspected |
| BC-55 | [#print](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#print) | Derived: the print command has no activation step (the #patch-activation note lists copying, sharing, fullscreen, and media with sound), so a click from script prints. | print.html: "print from a click in script prints: it needs no user activation" | automated | covered (see ambiguity 5) |
| BC-56 | [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Step 1: Play Pause plays the target if its `paused` attribute is true and pauses it otherwise, also after script played or paused it. | media.html: "play-pause plays an unmuted element when the user clicks, and pauses it", "play-pause follows the paused attribute, also after script plays or pauses the element", "The media commands work on video elements" | testdriver | covered |
| BC-57 | [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Step 2: Play plays the target, as `play()` does (fires `playing`; a playing element keeps playing). | media.html: "play and pause set one state", "Canceling the command event stops media commands" (positive control) | testdriver | covered |
| BC-58 | [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Step 3: Pause pauses the target, as `pause()` does, with no activation needed. | media.html: "play and pause set one state", "pause and mute need no user activation" | testdriver | covered |
| BC-59 | [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Step 4: Mute sets the `muted` attribute to the opposite of its value (the IDL attribute: `volumechange` fires, the `muted` content attribute and the volume don't change), with no activation needed. | media.html: "mute mutes and unmutes", "mute sets the muted IDL attribute, not the muted content attribute or the volume", "pause and mute need no user activation", "The media commands work on video elements" | automated + testdriver | covered (see ambiguity 1) |
| BC-60 | [#media](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#media) | Step 5: "Ignore any promise that playing returns": a play that fails reports no `unhandledrejection`. | media.html: "play on an element that can't play reports no unhandled rejection" | testdriver | covered (see ambiguity 10) |
| BC-61 | [#details](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#details) | Step 1: Toggle removes the `open` attribute when present, whatever its value, and otherwise sets it to `""`. | details.html: "toggle opens and closes", "toggle sets the open attribute to the empty string, and removes it whatever its value" | automated | covered |
| BC-62 | [#details](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#details) | Step 2: Open sets `open` to `""` only when there is no `open` attribute; an existing one, and its value, are left alone (no mutation). | details.html: "open and close set one state", "The open attribute changes, and the toggle event fires", "open on an open details element, and close on a closed one, change nothing", "open on an open details element leaves its open attribute alone" | automated | covered |
| BC-63 | [#details](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#details) | Step 3: Close removes the `open` attribute when present; on a closed element it does nothing. | details.html: "open and close set one state", "close closes an open details element, with the usual toggle event", "open on an open details element, and close on a closed one, change nothing", "close on a closed details element changes nothing", "toggle and close work on details elements in a named group" | automated | covered |
| BC-64 | [#details](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#details) | Note: changing `open` runs the usual steps: the `toggle` event fires (with `oldState` and `newState`), and opening one `details` in a named group (with `open` or `toggle`) closes the others. | details.html: "The open attribute changes, and the toggle event fires", "close closes an open details element, with the usual toggle event", "Opening a details element in a named group closes the others", "toggle and close work on details elements in a named group" | automated | covered |
| BC-65 | [#details](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#details), [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | Derived: the details commands need no activation (their algorithm has no activation step). | details.html: every subtest clicks from script, with no activation | automated | covered |
| BC-66 | [#idl](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#idl) | "The `command` IDL attribute … returns the new keywords, in lowercase, like the existing ones"; the setter stores the value as given. | idl.html: "command returns ${keyword}" (13), "The setter stores a keyword as given, and the getter returns it in lowercase" | automated | covered |
| BC-67 | [#idl](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#idl) | "This is also how pages detect support" (#example-detect). | idl.html: "Feature detection from the spec's example reports support"; native demo: "The spec's feature detection reports support" | automated | covered |
| BC-68 | [#changes-to-html](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#changes-to-html) | The edits to the HTML Standard. | — | — | untestable: editorial; their effects are the rows above |
| BC-69 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | `toggle`, `open`, and `close` on `details` should expose the button as expanded while the target is open, and collapsed otherwise, like `aria-expanded`, without ARIA attributes from the author. | manual/accessibility-manual.html step 1; native demo: "Details buttons are exposed as expanded or collapsed" | manual | partly: no web-exposed or WebDriver API reads the expanded state (testdriver reads only role and name) |
| BC-70 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | `play-pause` should expose pressed while the target plays. | manual/accessibility-manual.html step 2; native demo: "Media and fullscreen buttons are exposed as pressed" | manual | partly, as BC-69 |
| BC-71 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | `mute` should expose pressed while the target is muted. | manual/accessibility-manual.html step 2; native demo: as BC-70 | manual | partly, as BC-69 |
| BC-72 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | `fullscreen` should expose pressed while the target is shown fullscreen: while it, or an element inside it, is the fullscreen element. | manual/accessibility-manual.html steps 3 and 7; native demo: as BC-70, and "A fullscreen button is exposed as pressed while an element inside its target is fullscreen" | manual | partly, as BC-69 |
| BC-73 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | "Every command button should also expose the target as the element it controls, like `aria-controls`." | manual/accessibility-manual.html step 4; native demo: "Every command button exposes the element it controls" | manual | partly, as BC-69 |
| BC-74 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | "Author-set ARIA attributes win over these mappings." | manual/accessibility-manual.html step 6 | manual | partly, as BC-69 |
| BC-75 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | The user agent "should announce a successful copy, and a link copied in place of sharing". | manual/share-print-manual.html steps 1 and 3; manual/accessibility-manual.html step 5 | manual | partly, as BC-32: no API reads what assistive technology announces |
| BC-76 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | "the command doesn't change [the button's] label": its content and accessible name stay the same after copying. | copy.https.html: "Copying doesn't change the button's label"; manual/accessibility-manual.html step 5 | testdriver | covered |
| BC-77 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | Authoring: "Authors still label the button." | — | — | untestable: an authoring statement |
| BC-78 | [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | "The target must be in the button's tree, or, for a print or share button with no target, is the button's own document": a target in a shadow tree inside the button's tree, or in another document, gets no command. | events.html: "A command doesn't reach an element outside the button's tree"; for the button's own document, BC-90 | automated | covered (see ambiguity 7) |
| BC-79 | [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | Each command needs "the same transient activation as the script", the event is cancelable, and copying, sharing, and fullscreen check their permissions policies while printing keeps the sandbox's rules. | the rows they restate: BC-13, BC-18, BC-20, BC-31, BC-34, BC-41, BC-45, BC-48, BC-53 | testdriver | covered |
| BC-80 | [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | The answers to "Can script already do this?" and the Open UI questions. | — | — | untestable: rationale, not behavior |
| BC-81 | [#fullscreen](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#fullscreen) | Note: "Exiting leaves only the top fullscreen element, as `exitFullscreen()` does. If the target is fullscreen and an element inside it then went fullscreen too, one use of the command brings the target back, and a second leaves fullscreen", for `exit-fullscreen` and for `fullscreen`. | fullscreen.html: "exit-fullscreen on a target under a fullscreen element inside it leaves only the top one", "fullscreen on a fullscreen target with a fullscreen element inside it brings the target back, and a second use leaves fullscreen", "fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level" | testdriver | covered |
| BC-82 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target) | A button in the Print or Share state (any ASCII case) with no `commandfor` attribute has "the document element of the button's node document" as its target: the `command` event fires there, "with the button as its source", as the usual cancelable `CommandEvent`, and then the command runs on the page (it prints the button's document; it shares the document's URL). | events.html: "command=\"${attribute}\" with no commandfor attribute fires the command event at the document element" (4: `print`, `share`, `PRINT`, `Share`); print.html: "print with no commandfor attribute prints the page"; share.optional.https.html: "share with no commandfor attribute shares the page"; native demo: "print and share with no commandfor attribute fire the command event at the html element" | automated + testdriver | covered |
| BC-83 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target) | Note: "Only a missing attribute means the page. A `commandfor` attribute that names no element still gives no target, and the button does nothing": an ID that matches nothing, and an empty attribute. | events.html: "A commandfor attribute that names no element, or is empty, gives a print or share button no target"; print.html: "print with a commandfor attribute that names nothing does nothing"; native demo: "Only a missing commandfor means the page, and only for print and share" | automated + testdriver | covered |
| BC-84 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target) | "Every other command needs a `commandfor` attribute, as the existing commands do": copy, the three fullscreen commands, the media commands, and the details commands fire no `command` event with none. | events.html: "Only print and share work with no commandfor attribute"; native demo: as BC-83 | automated | covered |
| BC-85 | [#copied-event](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copied-event) | After text is written to the clipboard, a `copied` event fires at the button, "not at the element whose text was copied": an `Event` that bubbles (so "one listener on the document serves every copy button", #example-copied) and is not cancelable; one event for each copy. | copy.https.html: "A successful copy fires a copied event at the button", "One listener on the document gets a copied event for each copy, with the button as its target"; native demo: "A copied event fires at the button after each copy, and not when nothing is copied" (by eye) | testdriver | covered |
| BC-86 | [#copied-event](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copied-event) | "The event fires only after text was written to the clipboard. It does not fire when there was nothing to copy, when the page had no transient activation, or when the write was not allowed"; nor for a password field, an input without text, or a canceled command. | copy.https.html: "No copied event fires when nothing was copied", "No copied event fires without user activation", "No copied event fires where the clipboard-write permissions policy doesn't allow the write", "No copied event fires for a password field, an input without text, or a canceled command" | testdriver | covered |
| BC-87 | [#share](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#share), [#copied-event](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copied-event) | Step 7: when share copies the link instead, it fires a `copied` event at the button (the same bubbling, non-cancelable `Event`), and none when it neither shares nor copies (no activation, or the `clipboard-write` policy). | share.optional.https.html: "share fires a copied event at the button when it copies the link instead", "The copied event after share copies the link fires at the button, bubbles, and is not cancelable", "No copied event fires when share neither shares nor copies" | testdriver | covered (optional, as the fallback is a "should") |
| BC-88 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | "A print or share button with no `commandfor` attribute controls the page, and exposes no such relation." | manual/accessibility-manual.html step 8; native demo: "A print or share button with no commandfor attribute exposes no element that it controls" | manual | partly, as BC-69 |
| BC-89 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target) | "Everything after that is unchanged: … canceling it stops the command", for a button with no `commandfor` attribute. | print.html: "Canceling the command event at the document element stops a print button with no commandfor attribute" | testdriver | covered |
| BC-90 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target), [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | The target is the document element of the button's *node document*, "the button's own document": for a button in a shadow tree it is still the document's `html` element, and for a button in a frame it is the frame's. | events.html: "A print button in a shadow tree, with no commandfor attribute, targets the document element"; print.html: "print with no commandfor attribute prints the page" and share.optional.https.html: "share with no commandfor attribute shares the page" (both in a frame, which prints or shares the frame's document, not the test page) | automated + testdriver | covered (see ambiguity 18) |
| BC-91 | [#no-target](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#no-target), [#open-issues](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#open-issues) | Only the activation behavior gets the document element as the target: `commandForElement` "still returns null" for such a button. | events.html: "command=\"${attribute}\" with no commandfor attribute fires the command event at the document element" (4), after the event has been seen | automated | covered (see ambiguity 19) |
| BC-92 | [#copied-event](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copied-event) | "queue an element task on the DOM manipulation task source … to fire an event named `copied`": the event fires in a later task, not while the button's activation behavior runs. | copy.https.html: "The copied event fires in a later task, not while the button is being activated" | testdriver | covered |
| BC-93 | [#copied-event](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#copied-event) | Derived: the user agent fires the event with only `bubbles` set, so `isTrusted` is true and `composed` is false. | copy.https.html: "The copied event is trusted", "The copied event is not composed, and carries no clipboard contents" | testdriver | covered |
| BC-94 | [#security-privacy](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#security-privacy) | The `copied` event "carries no clipboard contents": it is a plain `Event`, with no `clipboardData`, `detail`, or `data`. | copy.https.html: "The copied event is not composed, and carries no clipboard contents", "A successful copy fires a copied event at the button" (the `Event` interface) | testdriver | covered |
| BC-95 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | Authoring: "A page that changes the label itself, in a `copied` listener, should make sure the change is announced only once." | — | — | untestable: an authoring statement |
| BC-96 | [#keywords](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#keywords) | The keywords `show-picker`, `step-up`, and `step-down`, each with its state. | idl.html: "command returns ${keyword}" (3 more) | automated | covered |
| BC-97 | [#valid-commands](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#valid-commands) | Show Picker is valid for `input` and `select`, Step Up and Step Down for `input`, whatever the element's type or attributes. | events.html: "show-picker is valid for input elements and select elements", "${keyword} is valid for input elements" (2) | automated | covered |
| BC-98 | [#pickers](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#pickers) | A mutable control shows its picker after a click, which consumes the transient activation; there is none without activation. Only a `select` must be rendered, so a hidden `input` works, and the command never clicks the control. | pickers.html: "show-picker shows a select element's picker", "show-picker on a date input consumes the user activation", "A click from script, without user activation, shows no picker", "show-picker works on a hidden ${type} input" (3) | testdriver | covered (the picker itself is browser UI, seen through `:open` and the activation) |
| BC-99 | [#pickers](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#pickers) | Nothing on a control that isn't mutable, or a `select` that isn't rendered, and no exception. | pickers.html: "show-picker does nothing on ${name}" (4), "show-picker does nothing on an input in a disabled fieldset" | testdriver | covered |
| BC-100 | [#pickers](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#pickers) | In a cross-origin frame, only file and color pickers open. | pickers.html: "show-picker shows no date picker in a cross-origin frame", "show-picker shows no select picker in a cross-origin frame", "show-picker shows a ${type} picker in a cross-origin frame" (2) | testdriver | covered |
| BC-101 | [#steps](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#steps) | The value moves by one step, or by the button's `value` in steps, for every type with steps, within `min` and `max`. | steps.html: "step-up and step-down work on type=${type}" (7), "The button's value is the number of steps", "A button value that isn't a positive integer means one step", "Steps stay within min and max", "Steps count from min", "A step does nothing when min is greater than max", "A step on an empty number field starts from 0", "A step on an empty date field starts from 1970, as stepUp() does", "A very large number of steps never turns around", "A command listener can change the type before the step" | automated | covered |
| BC-102 | [#steps](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#steps) | `input`, then `change`, fire only when the value changed, and the dirty value flag and user validity become true. | steps.html: "A step that changes the value fires input and change", "step-down fires plain input and change events", "A step sets the dirty value flag", "A step sets the control's user validity", "Focus stays on the step button" | automated | covered |
| BC-103 | [#steps](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#steps) | Nothing on a control that isn't mutable, a type with no steps, or `step="any"`. | steps.html: "step-up does nothing on ${name}" (5), "Neither step command does anything on ${name}" (4), "readonly doesn't stop a step on a range input" | automated | covered |
| BC-107 | [#patch-activation](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#patch-activation) | Canceling the `command` event stops the new commands too. | pickers.html: "Canceling the command event shows no picker"; steps.html: "Canceling the command event stops a step" | automated + testdriver | covered |
| BC-108 | [#a11y](https://arronei.github.io/HTML-Additions/builtin-commands/spec/#a11y) | A step button's new value is announced. | manual/accessibility-manual.html step 9 | manual | partly, as BC-69 |

## Subtests that pass in a browser without the feature

Before this work, 12 of the 52 subtests passed in stock Chromium, because each checked only that a command did
nothing:

- copy.https.html "A click from script, without user activation, doesn't copy", "Passwords, inputs without text, and
  empty text are not copied", "Canceling the command event doesn't copy"
- events.html "Canceling the command event stops the command", "A disabled button runs no command", "A submit button
  in a form submits instead of running the command"
- fullscreen.html "A click from script, without user activation, doesn't enter fullscreen", "exit-fullscreen does
  nothing when the target isn't fullscreen"
- four guards, kept: details.html "close still closes dialogs", idl.html "command returns close", "Other keywords,
  including short names and later commands, are still unknown" (since renamed, see the approval table), "Existing and
  custom commands are unchanged".

The eight that weren't guards now first show the feature working (the command event fired, or a positive control), so
they fail without it.

Now 5 of 207 pass in stock Chromium, all listed in [baseline-passes.json](baseline-passes.json) with a reason: the
four guards above (the third is now "Other keywords, including Open UI's longer names and later commands, are still
unknown") and details.html "close on a dialog still runs the dialog's own steps, with the button's value as the return
value".

`node tools/run-tests.mjs --baseline builtin-commands` exits 0. Each of the 23 subtests added for the 2026-12-22 spec
change that checks that nothing happens (no `copied` event, no `command` event, no fullscreen change) first or
afterward shows the same feature working, so all 23 fail in stock Chromium.

## Changes to existing subtests (needs owner approval)

These subtests existed before the template work. In that work none was renamed, and no assertion was removed or
weakened; new cases went into new subtests.

The rows from "Renamed with the keywords" down record what the 2026-12-22 spec change did to subtests that existed
before it; that update renamed subtests and reversed two of them, which is listed here so the owner can see it, since
it didn't go through this table at the time.

Every assertion message was rewritten to say what the spec expects and which section says so.

The copy.https.html helper `copied()` is now a wrapper around `copy()`, which also records the target's `command`
events and focuses the page before it uses the clipboard (`clipboardWrite()` and `clipboardRead()` in
[resources/commands.js](resources/commands.js)), because a click in a frame leaves focus there.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| copy.https.html: "A click from script, without user activation, doesn't copy" | Checked that the clipboard kept its text after `button.click()`. | Also asserts first that the `command` event fired at the target. | Vacuous on stock: a browser without the feature copies nothing either. #copy step 1, #patch-activation. |
| copy.https.html: "Passwords, inputs without text, and empty text are not copied" | Checked that a password, a checkbox, and an empty `p` left the clipboard alone. | First copies a text input (positive control), and asserts for each case that the `command` event fired. | Vacuous on stock. #copy steps 2.2, 2.4, 3. |
| copy.https.html: "Canceling the command event doesn't copy" | Canceled the event and checked the clipboard. | First copies the same markup uncanceled (positive control), and asserts that the canceled event fired. | Vacuous on stock. #patch-activation. |
| events.html: "Canceling the command event stops the command" | Canceled the event and checked that the `details` stayed closed. | First opens it with the uncanceled button (positive control), and asserts that the canceled event fired. | Vacuous on stock. #patch-activation. |
| events.html: "A disabled button runs no command" | Clicked a disabled button and checked that no event fired and the `details` stayed closed. | First enables the button and checks that it opens the `details` (positive control). | Vacuous on stock: no event fires there for any button. HTML's button activation behavior, unchanged by #patch-activation. |
| events.html: "A submit button in a form submits instead of running the command" | Clicked a submit button in a form and checked that the `details` stayed closed. | First clicks the same kind of button with no form owner, which opens its `details` (positive control), and asserts that the form's `submit` event fired. | Vacuous on stock. HTML's button activation behavior, unchanged by #patch-activation. |
| fullscreen.html: "A click from script, without user activation, doesn't enter fullscreen" | Checked that nothing changed after `button.click()`. | Also asserts first that the page has no transient activation and that the `command` event fired. | Vacuous on stock. #fullscreen, #patch-activation note. |
| fullscreen.html: "exit-fullscreen does nothing when the target isn't fullscreen" | Checked that no `fullscreenchange` fired. | Also asserts that the `command` event fired. | Vacuous on stock. #fullscreen step 3. |
| fullscreen.html (file) | Default harness timeout. | `<meta name="timeout" content="long">`; the subtests added before "exit-fullscreen does nothing …" run before any real click. | With 12 subtests, each waiting up to 2 s for an event that never comes in a browser without the feature, the stock run hit the 10 s harness timeout. |
| media.html: "play-pause follows the paused attribute, also after script plays or pauses the element" | Played a muted `<audio>` from script, with the comment that muting lets `play()` run without user activation. | Plays a muted `<video>` (the shared `setup()` takes the element's name), and the comment says why. | Wrong assumption, so the subtest depended on order: Chromium's autoplay policy lets script play muted video without activation, but blocks muted audio until the page has had a click, so the precondition passed only because earlier subtests clicked.<br><br>The spec's #media steps are unchanged; only the precondition's setup is fixed. |
| media.html: "pause and mute need no user activation" | Played a muted `<audio>` from script in a new frame. | Plays a muted `<video>` there. | The same wrong assumption: in a frame with no activation, `play()` of muted audio is allowed only after the top page has had a click, so the precondition depended on order. |
| share.optional.https.html: "A click from script, without user activation, doesn't share or copy" (through the `share()` helper) | Called `button.click()` in the frame while the top page had focus. | The helper focuses the frame's window first, then calls `button.click()`. | The subtest could pass for the wrong reason: a copy from a document without focus fails whatever the activation, so it tested focus, not #share step 1. A real click gives the frame focus too. |
| print.html: "print on an element prints the button's whole document", "print on an iframe prints the frame's document, not the page", "print on a cross-origin iframe prints the frame's document", "print on an iframe sandboxed without allow-modals prints nothing" (through `assert_page_not_printed()`) | Counted this page's `beforeprint` events over the whole file, so one subtest that printed the page made every later one fail too. | The count goes back to 0 when each subtest ends (`add_result_callback`), so each subtest sees only its own prints. | A failure is reported by the subtest that caused it. No assertion changed; each subtest still fails if it prints the page itself. |
| copy.https.html (file) | Default harness timeout. | `<meta name="timeout" content="long">`. | The new subtest "A click from script after the user activation expired doesn't copy" waits about 5 s for transient activation to expire. |
| details.html, idl.html, and the other subtests of copy.https.html, events.html, fullscreen.html, and media.html | — | Messages only (media.html's precondition that the keyword is supported is reworded). | — |
| **Renamed with the keywords** (2026-12-22, by the spec change's own update): the file copy-text.html is now copy.https.html; idl.html "command returns copy-text", "command returns toggle-fullscreen", "command returns toggle-muted"; events.html "copy-text is valid for any HTML element", "toggle-fullscreen is valid for any HTML element", "toggle-muted is valid only for media elements"; fullscreen.html "toggle-fullscreen enters and leaves fullscreen", "toggle-fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level", "exit-fullscreen and toggle-fullscreen exit fullscreen without user activation", "toggle-fullscreen on the html element shows the whole page fullscreen", "toggle-fullscreen in a frame enters and exits fullscreen for the frame's document"; media.html "toggle-muted mutes and unmutes", "toggle-muted sets the muted IDL attribute, not the muted content attribute or the volume", "pause and toggle-muted need no user activation" | Used the keywords `copy-text`, `toggle-fullscreen`, `toggle-muted`, in the subtest's name, markup, and messages. | The same subtests with `copy`, `fullscreen`, `mute`: "command returns copy", "fullscreen enters and leaves fullscreen", "mute mutes and unmutes", and so on. No assertion changed.<br><br>Every other subtest that used an old keyword in its markup or messages was updated the same way, and messages that cited #copy-text cite #copy. | The spec renamed the keywords and the section (#keywords, #copy). A result history keyed by subtest name restarts for these 14. |
| idl.html: "Other keywords, including short names and later commands, are still unknown" (guard) | Asserted that `copy`, `copytext`, `copy-text` with a trailing space, `fullscreen`, `mute`, `show-picker`, and `step-up` read as `""`. | Renamed "Other keywords, including Open UI's longer names and later commands, are still unknown"; asserts that `copy-text`, `copytext`, `copy` with a trailing space, `toggle-fullscreen`, `toggle-muted`, `show-picker`, and `step-up` read as `""`.<br><br>Its entry in baseline-passes.json was renamed and reworded with it. | Wrong per the current spec: `copy`, `fullscreen`, and `mute` are now the keywords (#keywords), and Open UI's longer names are only an alternative (#alt-names).<br><br>Still a guard: it passes with or without the feature, and fails in a browser that accepts both spellings. |
| idl.html: "Existing and custom commands are unchanged" (guard); "Only an ASCII case-insensitive match is a keyword"; "The setter stores a keyword as given, and the getter returns it in lowercase"; "Feature detection from the spec's example reports support" | Used `--copy-text`; `toggle-fullscreen` followed by U+200B; `Copy-Text` and `TOGGLE-MUTED`; `copy-text` as the probe. | Use `--copy`; `fullscreen` followed by U+200B; `Copy` and `MUTE`; `copy` as the probe (#example-detect). | The same cases with the new keywords (#keywords, #idl). |
| events.html: "Only an ASCII case-insensitive match is a keyword" | Positive control `Copy-Text`; rejected <code>&#32;copy-text</code>, <code>copy-text&#32;</code> (spaces), and `copy‑text` with U+2011 in place of the hyphen. | Positive control `Copy`; rejects <code>&#32;copy</code>, <code>copy&#32;</code>, and still `copy‑text` with U+2011. | The new keywords (#keywords).<br><br>`copy‑text` no longer differs from a keyword only in its hyphen, so that case lost its point; the new idl.html subtest "A keyword with another hyphen character, or with white space around it, is not a keyword" checks other hyphens on `play-pause`. |
| fullscreen.html: "exit-fullscreen does nothing when another element, not the target, is fullscreen" | With #stage fullscreen, `exit-fullscreen` on #inner (inside it) and on #outer (around it) both did nothing. | Renamed "exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it": on #inner it still does nothing; on #outer it now leaves fullscreen. | Wrong per the current spec for the ancestor: #outer has the fullscreen element inside it, so it is shown fullscreen (#shown-fullscreen) and Exit Fullscreen exits (#fullscreen step 3). The earlier text counted only the target itself. |
| fullscreen.html: "exit-fullscreen does nothing when its target is fullscreen under another element" | With #stage fullscreen and #inner, inside it, fullscreen on top, `exit-fullscreen` on #stage did nothing and #inner stayed fullscreen. | Renamed "exit-fullscreen on a target under a fullscreen element inside it leaves only the top one": it now leaves fullscreen one level, and #stage is the fullscreen element again. | Wrong per the current spec: #stage is shown fullscreen (#shown-fullscreen), and "one use of the command brings the target back" (#fullscreen, note). |
| fullscreen.html: "exit-fullscreen does nothing when the target isn't fullscreen" | Message: "exit-fullscreen exits only if the target is the fullscreen element". | Message: "exits only if the target is shown fullscreen, and nothing is fullscreen" (#fullscreen step 3). | Message only (this reconcile): the old wording stated the earlier rule. |
| manual/share-print-manual.html: "Printing the page prints the whole page" (step 4) | The script gave the `html` element `id="html"`, and the button named it with `commandfor="html"`. | The `html` element has no `id`; the script points the button at it with `commandForElement`. The step's instructions and its precondition are the same. | This reconcile: the new step 7 on the same page ("A share button with no commandfor shares the page") expects a link with no fragment, and share puts the target's `id` in the fragment (#share step 5), so the root can't have one (see ambiguity 16). |
| idl.html: "Other keywords, including Open UI's longer names and later commands, are still unknown" (guard, 2026-12-24, by the spec change's own update in 250c16d; listed here afterward) | Asserted that `show-picker` and `step-up`, among others, read as `""`. | Asserts it for `toggle-details`, `share-file`, and `copy-html` instead. | `show-picker` and `step-up` are keywords now (#keywords). |
| pickers.html: "show-picker shows no date picker in a cross-origin frame" | Clicked the frame as soon as it loaded. | Uses the helper of the new cross-origin subtests, which first waits until the frame has painted. The assertions are the same. | A click can miss a frame in another process that hasn't painted yet, which made the new subtests time out now and then. |
| copy.html and share.optional.html (approved by the owner 2026-12-22; **files renamed**) | The files were served over plain http in Chromium's web tests, where `navigator.clipboard` doesn't exist. | Renamed copy.https.html and share.optional.https.html. Every subtest keeps its name and assertions; `clipboardWrite()` gained a secure-context precondition. | The async clipboard API is only exposed in secure contexts, and a web test is one only when its file name has `.https`. |

## Polyfill results

`polyfill/expected-failures.json` didn't exist before the template work; it was created with `--update-expectations`
and has only been changed that way.

Before the template work the runner passed 48 of 52 subtests with the polyfill; after it, 120 of 123; after the spec
change's own update, 127 of 130. Now 201 of 207 pass.

The 6 expected failures, each in the polyfill README's
[differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec):

| Subtest | Kind | Why |
| --- | --- | --- |
| events.html: "The command event for a new keyword is trusted" | limit of script | Script can't fire a trusted event (difference 1). |
| copy.https.html: "The copied event is trusted" (new) | limit of script | The same, for the `copied` event (difference 9). |
| print.html: "print on a cross-origin iframe prints the frame's document" | limit of script | Script can't call `print()` on a cross-origin window (difference 5). |
| steps.html: "A step sets the control's user validity" | polyfill gap | The polyfill doesn't set it (difference 13). Script has no direct way, but submitting a temporary form that holds the control would. |
| events.html: "The command event for a new keyword is composed, like the event for an existing one" | polyfill gap | The polyfill creates the event without `composed: true` (difference 8); possible in script, not done. |
| events.html: "A print button in a shadow tree, with no commandfor attribute, targets the document element" (new) | polyfill gap | The polyfill finds the clicked button from the click event's target, which at `window` is the shadow host, so it runs no command for any button in a shadow tree (difference 12).<br><br>Reading `event.composedPath()` would close it for open shadow trees; a closed one stays a limit of script. |

No polyfill bug was found in the new behavior: with the 23 new subtests, the polyfill's `copied` event, its targets
for buttons with no `commandfor`, and its "shown fullscreen" rule all do what the spec says, apart from the two new
rows above.

The polyfill's code wasn't changed in this reconcile. (In the template work one polyfill bug was fixed, with the
owner's review: `open` sets the `open` attribute only when the element has none, #details step 2.)

## Mutation check

In the template work, ten plausible wrong implementations, each a one-line change to a copy of the polyfill, were swapped in and the tests
run (the original was restored and checked with `cmp` after each). Every one was caught; two needed the new subtests
marked *.

| Mutant | Caught by |
| --- | --- |
| `exit-fullscreen` exits when anything is fullscreen | fullscreen.html: "exit-fullscreen does nothing when another element, not the target, is fullscreen" (now "exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it", and "exit-fullscreen does nothing on a target beside the fullscreen element") |
| "fullscreen already" is "something is fullscreen" | the same, and "fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level" |
| `copy` copies `textContent` | copy.https.html: "Copies only the text the user sees", "Copies what innerText returns, as the user sees it" |
| `copy` copies the button's `value` whatever the target | copy.https.html: "A button with a value that targets another element copies the target's text, not its own value" * |
| `share` uses the raw `href` | share.optional.https.html: "share on a link links to the link's own URL" |
| `share` keeps the page's fragment when the target has no `id` | share.optional.https.html: "share on an element without an id links to the page's URL with no fragment" |
| `print` on an iframe prints the page | print.html: "print on an iframe prints the frame's document, not the page", "print on an iframe sandboxed without allow-modals prints nothing" |
| `print` requires user activation | print.html: "print from a click in script prints: it needs no user activation" * |
| `play-pause` tracks its own state instead of `paused` | media.html: "play-pause follows the paused attribute, also after script plays or pauses the element" |
| media commands are valid for any element | events.html: "${keyword} is valid only for media elements" (4) |

### For the 2026-12-22 spec change

Twelve more, for the new and changed behavior, each a small change to a copy of the polyfill in /tmp, swapped in for
a full `--polyfill` run and restored (checked with `cmp` after the last one). Every one was caught. Four were caught
only by subtests added in this reconcile, marked *; the others also by subtests the spec change's own update added.

| Mutant | Caught by |
| --- | --- |
| Open UI's longer names are accepted as well (`copy-text`, `toggle-fullscreen`, `toggle-muted` as aliases) | idl.html: "Other keywords, including Open UI's longer names and later commands, are still unknown" |
| The `copied` event fires at the element whose text was copied | copy.https.html: "A successful copy fires a copied event at the button", "One listener on the document gets a copied event for each copy, with the button as its target", "No copied event fires for a password field, an input without text, or a canceled command" |
| The `copied` event fires at once, before the write and whatever its result | copy.https.html: "The copied event fires in a later task, not while the button is being activated" *, "No copied event fires where the clipboard-write permissions policy doesn't allow the write" * |
| The `copied` event doesn't bubble | copy.https.html: "A successful copy fires a copied event at the button" and 8 more; share.optional.https.html: 2 |
| The `copied` event is cancelable and composed, like the `command` event | copy.https.html: "A successful copy fires a copied event at the button", "The copied event is not composed, and carries no clipboard contents"; share.optional.https.html: "The copied event after share copies the link fires at the button, bubbles, and is not cancelable" |
| `share` copies the link without firing `copied` | share.optional.https.html: "share fires a copied event at the button when it copies the link instead", and the 2 new subtests |
| Every command for any HTML element works with no `commandfor` (copy and fullscreen too) | events.html: "Only print and share work with no commandfor attribute" * |
| A `commandfor` that names nothing also means the page | events.html: "A commandfor attribute that names no element, or is empty, gives a print or share button no target"; print.html: "print with a commandfor attribute that names nothing does nothing" |
| The earlier rule: only the target itself counts as fullscreen | fullscreen.html: "exit-fullscreen and fullscreen leave fullscreen when an element inside the target is fullscreen" and 4 more |
| A target inside the fullscreen element counts as shown fullscreen too | fullscreen.html: "exit-fullscreen does nothing on a target inside the fullscreen element, and leaves fullscreen on a target around it" and 3 more |
| `request-fullscreen` does nothing whenever the target is shown fullscreen (step 4 uses "shown") | fullscreen.html: "request-fullscreen on a target with a fullscreen element inside it requests fullscreen for the target itself" *, "request-fullscreen from a click in script still requests fullscreen when only an element inside its target is fullscreen" * |
| Exiting leaves fullscreen completely, not one level | fullscreen.html: "exit-fullscreen on a target under a fullscreen element inside it leaves only the top one", "fullscreen on a fullscreen target with a fullscreen element inside it brings the target back, and a second use leaves fullscreen", "fullscreen requests fullscreen for its target while another element is fullscreen, and exits only one level" |

A native implementation can also go wrong where the polyfill can't be made to: it can test "inside the target" with
an ordinary descendant check, which misses a fullscreen element in a shadow tree (script sees the shadow host as the
fullscreen element, so the polyfill is right by construction). fullscreen.html: "exit-fullscreen and fullscreen leave
fullscreen when the fullscreen element is in a shadow tree inside the target" is there for that.

### For show-picker, step-up, and step-down (2026-12-24)

Fourteen more, each a small change to a copy of the polyfill in /tmp, run against pickers.html and steps.html. Twelve
were caught. The other two led to an assertion each, marked *, that catches them.

| Mutant | Caught by |
| --- | --- |
| A count over 2147483647 wraps around, as in a plain `stepUp()` call | steps.html: "A very large number of steps never turns around" |
| A count is at most 100 | the same |
| Steps count from 0 instead of from `min` | steps.html: "Steps count from min" |
| `readonly` stops only `step-up`; only the control's own `disabled` attribute counts | steps.html: "Neither step command does anything on ${name}" |
| `step-down` fires no events; `change` is cancelable; `input` is an `InputEvent` | steps.html: "step-down fires plain input and change events" |
| The control takes focus | steps.html: "Focus stays on the step button" |
| The step also writes the `value` attribute | steps.html: "A step sets the dirty value flag" * |
| A step leaves an empty number field empty | steps.html: "A step on an empty number field starts from 0" |
| A hidden input shows no picker | pickers.html: "show-picker works on a hidden ${type} input" |
| No picker is shown in any cross-origin frame | pickers.html: "show-picker shows a ${type} picker in a cross-origin frame" |
| The command clicks the control instead of showing its picker | pickers.html: "show-picker works on a hidden ${type} input" * |

The openable commands weren't in this pass, because they were moving to [a proposal of their own](../../openable-attribute/).

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **Which `muted` attribute.** #media says Mute sets "target's `muted` attribute to the opposite of its current
   value". Media elements have a `muted` IDL attribute and a `muted` content attribute (which is only the default,
   `defaultMuted`).

   The tests read it as the IDL attribute, like `paused` in the step before, because toggling the content attribute
   wouldn't mute a playing element; "the `muted` IDL attribute" would settle it.
2. **"Valid for any HTML element, the way the popover states are."** In HTML the popover states aren't valid for
   every element: they act only on elements with a `popover` attribute. The comparison is confusing. The tests read
   "any HTML element" literally: every element in the HTML namespace, and no SVG or MathML element.
3. **Share is mostly "should".** Copying the link where the page can't share is a "should", and so is telling the
   user, so a browser that does nothing there conforms, and the link the command builds can't be observed at all.

   The tests are in `share.optional.https.html` for that reason. It also isn't said whether sharing consumes the
   button's activation, as `navigator.share()` does, or what happens when the user cancels the share sheet.
4. **Clipboard permission.** "The user agent must not ask for permission" doesn't say what happens when the user has
   already denied `clipboard-write` for the site: is the denial ignored, too? The open issue "Clipboard permission"
   covers the rationale, not this case. In step 4 the permissions policy check also comes after "Write text", though
   it has to happen first.
5. **Printing and activation.** The print command has no activation step, and the note lists the commands that need
   activation without print, so the tests expect a click from script to print.

   HTML's printing steps let a user agent ignore a print request, so a browser that blocks `print()` without
   activation would fail that subtest while arguably conforming. The spec could say "Print needs no transient
   activation".
6. **"Pressed while the target plays."** #a11y doesn't say whether a media element that is not paused but waiting
   for data "plays". "Pressed while the target's `paused` attribute is false" would match the command's own test.
7. **Targets in other trees.** #security-privacy says "The target must be in the button's tree" (now with the
   exception for print and share buttons with no target, see 18), but HTML's
   `commandForElement` reflection also allows a target in a shadow-including ancestor's tree. The tests only check
   targets that both readings exclude: one in a deeper shadow tree and one in another document.
8. **Unreachable branch.** #print step 1's "whose content navigable is not null" can't be false for a connected
   `iframe` in a document where a button can be activated, so the "Otherwise" for such an `iframe` never runs.
9. *(Settled by the 2026-12-22 text, and removed: "exit fullscreen in a stack". The definition of "shown
   fullscreen" and the note under #fullscreen now say what happens to a fullscreen target under another one.)*
10. **"Ignore the promise."** #fullscreen step 4 and #media step 5 say to ignore the promise that
    `requestFullscreen()` or playing returns.

    Ignoring a rejected promise that script never sees could still report it as an unhandled rejection, as an author's
    `element.play()` without `catch()` does.

    The tests read "ignore" as "the page sees nothing", so no `unhandledrejection` event fires; "mark it as handled"
    would say so.
11. **Text that is only white space.** #copy step 3 returns only for the empty string, so a value of one space,
    or text that is only line breaks, is copied as it is, while #share strips and collapses a link's text. The tests
    follow the text (white space is copied, never trimmed); the spec could say whether that is meant.
12. **Which URL a link's `href` parses against.** #share step 4 says "an `href` attribute that parses to a URL"
    without naming the base URL, while step 5 uses "a copy of document's URL", which ignores a `base` element.

    The tests parse the `href` against the document's base URL, as the `href` IDL attribute does, and expect the
    document's own URL for other elements; "parses, relative to the document's base URL," would remove the doubt.
13. **How an `id` goes into the fragment.** #share step 5 sets the URL's fragment "to that value", the raw `id`.

    Setting a URL record's fragment directly skips the URL parser's fragment percent-encoding, so an `id` with a
    space, a `#`, or non-ASCII text would serialize to a URL that differs from what parsing the same string gives (`#a
    b` versus `#a%20b`), and could even be ambiguous.

    The tests use only `id`s that both readings serialize alike; "set the fragment to the result of running the
    fragment percent-encode on the value" (or the URL setter's steps) would settle it.
14. **"As the user sees it" for a target that isn't rendered.** #copy step 2 says the get the text steps return "the
    text as the user sees it", but for an element that isn't being rendered (`hidden`, `display: none`) they return
    its descendant text content, which the user doesn't see at all.

    The tests follow the algorithm it names (a `hidden` target copies its text content), so the note is only
    approximately true; the spec could say whether a target that isn't rendered should copy nothing instead.
15. **Popover targets skip the validity check.**

    HTML's button activation behavior runs a target's "is valid command steps" only when the target isn't a popover,
    so for a target with a `popover` attribute every keyword passes and the `command` event fires. #valid-commands
    says the media states are valid only for media elements and the details states only for `details`, and #patch-activation then runs the media or details steps for any target whose command is in one of those states, so
    a `play-pause` button for a `<div popover>` would run the media command on a `div`.

    The tests only check a target that is both `details` and a popover; the spec could say that the new states' steps
    also check the target's type, or that #valid-commands applies to popovers too.
16. **"Share this page" on a page whose `html` element has an `id`.** With no `commandfor`, the target is the document
    element (#no-target), and #share step 5 puts the target's `id` in the fragment.

    So on `<html id="page">`, which the spec's own #example-no-target and #example-print use, `<button
    command="share">` shares `…#page`, not the page's plain URL, and "This is the same as pointing the button at the
    html element" holds only because both do that.

    The tests share from documents whose root has no `id`; the spec could say that a button with no target shares the
    URL with no fragment.
17. **Request Fullscreen on a target that is shown fullscreen through an element inside it.**

    Step 4 requests fullscreen for the target unless the target itself is the fullscreen element, so here it does
    request it, and the target goes on top of its own descendant (Chromium allows that; the tests expect the target to
    become the fullscreen element).

    The open issue "Fullscreen inside the target" asks the matching question only for `fullscreen`. It also isn't said
    whether a `request-fullscreen` button's exposed state changes (#a11y lists only `fullscreen`).
18. **Buttons outside the document tree with no `commandfor`.**

    The target is "the document element of the button's node document", so a print or share button in a shadow tree
    acts on the page (tested, since the text is clear), and so, read literally, does one that isn't connected at all
    when script calls `click()` on it; HTML's `commandfor` never reaches outside the button's tree.

    For a button in a shadow tree, a listener at the `html` element also sees the event's `source` retargeted to the
    shadow host, so "with the button as its source" is true only inside the button's tree. The tests check the event's
    source only for buttons in the document tree.
19. **`commandForElement` with no `commandfor`.** That it "still returns null" is said only in the open issue "What
    the event's target is with no commandfor", not in #no-target or #idl. The tests assert null, because #no-target
    patches only the activation behavior; a sentence in #no-target would make it normative.
20. **When the `copied` event's task is queued.** #copy step 6 queues the task after step 4 wrote the text, but
    writing "as `navigator.clipboard.writeText()` does" finishes in parallel in most engines, and the spec doesn't say
    that step 6 waits for the write to succeed; "The event fires only after text was written to the clipboard" says it
    must.

    It also names only the permissions policy as a way for the write to be "not allowed"; a write that fails for
    another reason (the system clipboard is busy, the document lost focus) isn't covered. The tests require the event
    to come in a later task than the click, and never without a successful write.
21. **Whether a share that copies is announced twice.** #share's last step tells the user that the link was copied,
    and fires `copied`; #a11y asks pages that change a label in a `copied` listener to make sure it is announced only
    once. A page can't tell a `copied` from `copy` from one from `share`'s fallback (the open issue "The copied event"
    is related).
