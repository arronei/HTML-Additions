# Built-in commands: tests

Conformance tests for the [More Built-in Commands spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards. Every other subtest fails without the feature, so a pass means the
  browser does what the spec says. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline builtin-commands`, in a stock Chrome, fails and names it ("passes without the
  feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the feature mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye where it can't (copying, sharing, fullscreen, and printing need a real click; the accessible states need an inspector or a screen reader). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it. Tests that need user activation click the button with `testdriver.js`; a test that needs a page
without activation, or a document of its own, uses a new same-origin frame,
[resources/frame.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/resources/frame.html).
Each assertion message says what the spec expects and which section says so. Every subtest that checks that a
command did nothing first checks that its `command` event fired (`assert_command_fired()` in
[resources/commands.js](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/resources/commands.js)),
or shows the command working in a positive control, so it fails in a browser without the feature.

| Test | What it checks |
| --- | --- |
| [copy.https.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/copy.https.html) | `copy` copies an element's rendered text (what `innerText` returns), a control's current value (every input type whose value mode is "value", and `textarea`), a select's selected labels in tree order, an output's value, and a button's own value when it targets itself, but never another button's value. It doesn't copy passwords (in any case), other inputs, or empty text, nor without transient user activation (sticky activation isn't enough), when the `command` event is canceled, or where the `clipboard-write` permissions policy forbids it. Enter and Space copy, white space is copied as it is, and copying doesn't change the button's label. A successful copy fires a `copied` event at the button, not at the copied element: a trusted, plain `Event` that bubbles to the document, isn't cancelable or composed, carries no clipboard contents, and comes in a later task. No `copied` event fires when nothing was copied, without user activation, where the permissions policy forbids the write, for a password field, or for a canceled command. |
| [details.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/details.html) | `toggle`, `open`, and `close` on `<details>`: the `open` attribute's value, leaving it alone when it is already in the requested state, the `toggle` event, named groups (with `open`, `toggle`, and `close`), a details element that is also a popover, and that `close` still closes dialogs with the dialog's own steps. |
| [events.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/events.html) | Which targets each command is valid for (HTML elements only), ASCII case-insensitive keywords, the `command` event's `command`, `source`, flags, `composed`, and `isTrusted`, canceling it (for every command whose effect is synchronous), a listener that disconnects the target, disabled buttons, submit buttons, and targets outside the button's tree. Buttons with no `commandfor` attribute: `print` and `share` (in any case) fire the `command` event at the `html` element with the button as its source, also from a shadow tree, while `commandForElement` stays `null`; every other command fires nothing; and a `commandfor` that names nothing, or is empty, gives no target. |
| [fullscreen.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/fullscreen.html) | `fullscreen`, `request-fullscreen`, and `exit-fullscreen`: entering and leaving, when the target or an element inside it (also in a shadow tree) is the fullscreen element, one level at a time ("one use brings the target back, and a second leaves fullscreen"), the `html` element, `fullscreenerror` and no fullscreen from a click in script, leaving fullscreen without activation, nothing for a target inside or beside the fullscreen element, `request-fullscreen` doing nothing only when the target itself is the fullscreen element, a frame's own document, no unhandled rejection when a request fails, canceling, and the `fullscreen` permissions policy. |
| [idl.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/idl.html) | `button.command` returns each new keyword in lowercase, only for an ASCII case-insensitive match (not with another hyphen character or white space around it), still returns `""` for other keywords such as Open UI's longer names, and keeps the existing and custom commands; the spec's feature detection. |
| [media.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/media.html) | `play-pause`, `play`, `pause`, and `mute` on `<audio>` and `<video>`: playing an unmuted element after a real click, following the `paused` attribute, the `muted` IDL attribute (not the content attribute or the volume), no activation needed to pause or mute, no unhandled rejection when playing fails, and canceling. |
| [openable.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/openable.html) | `toggle-openable`, `open-openable`, and `close-openable`: closed and hidden at first, `:open`, the `beforetoggle` and `toggle` events and their `source`, canceling, removing the `openable` attribute, and nothing on an element without the attribute or on `details`, `dialog`, `input`, and `select`. |
| [pickers.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/pickers.html) | `show-picker` shows a select's picker after a click, consumes the user activation, and does nothing without activation, on a disabled, read-only, or unrendered control, or for a date in a cross-origin frame. |
| [print.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/print.html) | `print` prints the button's document, or an iframe's document (also a cross-origin one) and not the page, watched through `beforeprint`; a frame sandboxed without `allow-modals` doesn't print; a click from script prints; canceling stops it. In a browser with a print dialog, each subtest that prints opens one. With no `commandfor` attribute it prints the page and the `command` event fires at the `html` element, where canceling it stops the print; a `commandfor` that names nothing does nothing. |
| [share.optional.https.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/share.optional.https.html) | The link `share` builds: the page's URL with the target's `id` as the fragment, or no fragment; a link's or area's own URL, resolved; not for an `<a>` without a valid `href` or another element with an `href` attribute; the document's URL, not its base URL, for an element, and the base URL for a link. Each button is in a frame whose `web-share` permissions policy is `'none'`, so the browser can't share and should copy the link instead, which script can read. That step is a "should", so the file is `.optional`. Also: no user activation, an expired (only sticky) activation, canceling, and the `clipboard-write` policy. With no `commandfor` attribute it shares the page's URL with no fragment. The fallback copy fires `copied` at the button (bubbling, not cancelable), and no `copied` event fires when share neither shares nor copies. |
| [steps.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/steps.html) | `step-up` and `step-down` on every type with steps: the button's `value` as the number of steps, `min` and `max`, `input` and `change` events only when the value changed, user validity, and nothing on a control that is disabled, read-only, or has no steps. |

Without the feature, in stock Chromium, 5 of the 224 subtests pass, all guards in baseline-passes.json. With the
polyfill, the runner passes 217 of 224. The 7 in [expected-failures.json](../polyfill/expected-failures.json) are
listed in the polyfill README's [differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec):

| Subtest | Kind |
| --- | --- |
| events.html: "The command event for a new keyword is trusted" | limit of script: script can't fire a trusted event |
| copy.https.html: "The copied event is trusted" | limit of script: the same |
| print.html: "print on a cross-origin iframe prints the frame's document" | limit of script: script can't print a cross-origin frame |
| openable.html: "An open openable element matches :open" | limit of script: script can't make an element match a pseudo-class |
| steps.html: "A step sets the control's user validity" | polyfill gap: the polyfill doesn't set user validity |
| events.html: "The command event for a new keyword is composed, like the event for an existing one" | polyfill gap: the polyfill's event isn't composed |
| events.html: "A print button in a shadow tree, with no commandfor attribute, targets the document element" | polyfill gap: the polyfill doesn't see buttons in shadow trees |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its button's
command is valid for the target and fires a `command` event there (canceled, so nothing happens); where it doesn't, as
in a browser without the feature (where "nothing is announced" could look like a result), the step fails at once and
its buttons are disabled. A step about a button with no `commandfor` attribute checks instead that its `command` event
reaches the `html` element (`assert_no_target_command_runs()`).

| Test | What it checks |
| --- | --- |
| [manual/share-print-manual.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/manual/share-print-manual.html) | The share sheet gets the page's URL with the section's `id` and the page's title, or a link's URL and text; copying needs no permission prompt and is announced; the print dialog prints the whole page, or only an iframe's document; a print button with no `commandfor` prints the whole page, and a share button with none shares the page's URL with no fragment. |
| [manual/accessibility-manual.html](https://github.com/arronei/HTML-Additions/blob/main/builtin-commands/tests/manual/accessibility-manual.html) | With the accessibility inspector or a screen reader: details buttons are expanded or collapsed, `play-pause`, `mute`, and `fullscreen` buttons are pressed, every command button controls its target, author ARIA wins, and copying is announced without changing the button's label; a `fullscreen` button is pressed while an element inside its target is fullscreen; a print or share button with no `commandfor` exposes no controlled element; openable buttons are expanded or collapsed; and a step button's new value is announced. |
