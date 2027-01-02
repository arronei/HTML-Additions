# Try Visually hidden content in Chromium

This folder holds a Chromium patch that implements [Visually hidden content](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`hidden-visually.patch`](hidden-visually.patch) · <a href="hidden-visually.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=hidden-visually), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 67 of 67 tests |
| Runtime flag | `HiddenVisually,CSSRevealedPseudoClass` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 67/67 proposal tests; web_tests: All 10 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: All 181 tests ran as expected (180 passed, 1 didn't). | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 171 tests ran as expected (170 passed, 1 didn't). | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.css -0.3% overall (slowest story MixinInvalidationOneShadow_html_1 8.3%); blink_perf.dom 0.1% overall (slowest story deep_tree_clonenode_html_1 2%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `visual` and `until-focus` keywords to the `hidden` attribute, which hide an element from sight but keep it for assistive technology.

**Rendering**

- With the feature on, the keywords no longer map to `display: none`.
- A user agent style rule (behind `@supports blink-feature(HiddenVisually) or blink-feature(HTMLAdditions)`) clips the element to a 1px box out of the flow. It takes up no space and paints nothing, but stays in the accessibility tree.

**When `until-focus` is shown**

- While it, or something inside it, has focus.
- While it is or contains the fragment target.
- While it is or contains the trigger of a showing popover. This uses each showing popover's own trigger, so a trigger of two popovers stays shown until both close.
- The `:revealed` pseudo-class matches a revealed `until-focus` element, in author style sheets too.

**Other behavior**

- Find-in-page (and `window.find()`) skips text in visually hidden elements.
- Setting a visually hidden keyword doesn't take focus away.
- `element.hidden` returns and stores the keywords, lowercased.
- The earlier names `visually` and `visually-until-focus` are plain hidden values.

### Not implemented yet

- An author `:revealed` rule isn't restyled when the fragment target, or a popover's trigger, is removed from inside the element (the user agent rule is, through `:has()`).

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/hidden-visually 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/hidden-visually.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/editing/finder/find_buffer.cc`
- `third_party/blink/renderer/core/html/html_element.cc`
- `third_party/blink/renderer/core/html/html_element.h`
- `third_party/blink/renderer/core/html/keywords.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/README.md`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/copy.https.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/focus.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/idl.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/manual/assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/manual/find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/reftests/not-painted-ref.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/reftests/not-painted.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/rendering.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/revealed.html`
- `third_party/blink/web_tests/wpt_internal/hidden-visually/text.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable HTML Additions**, set it to Enabled, and restart. That one switch turns on every HTML Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=HiddenVisually,CSSRevealedPseudoClass
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=HiddenVisually,CSSRevealedPseudoClass node tools/run-tests.mjs hidden-visually
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/hidden-visually/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=HiddenVisually,CSSRevealedPseudoClass wpt_internal/hidden-visually
```

## Changes since the last patch

Made `:revealed` the one pseudo-class shared with reveal-attribute.

**What changed**

- `:revealed` is one pseudo-class shared with hidden-visually, as both specs say: it matches an input whose value is revealed or an element with hidden="until-focus" while it shows (either is enough).
- Both patches carry the same shared code (a `CSSRevealedPseudoClass` runtime feature implied by HTML Additions, and `Element::MatchesRevealedPseudoClass()`), so they stack cleanly; with one patch alone it covers that patch's case.
- The flag now lists `CSSRevealedPseudoClass` too.
- Renamed the keywords to `visual` and `until-focus` (the earlier names now fall through to plain hidden), added the `:revealed` pseudo-class and the find-in-page exclusion, put the user agent rule behind `@supports`, and made the popover case use each showing popover's trigger, so a trigger of two showing popovers stays revealed until both close.

**Tests**

- Tests resynced from the proposal (now with `revealed.html`, `find-in-page.tentative.html`, `copy.https.html`, reftests and manual pages); the patch's own `dynamic.html` is now `edge-cases.html`, with cases for the earlier keywords, author `:revealed` invalidation and find.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "hidden-visually patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/HTML-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Visually hidden content](https://github.com/arronei/HTML-Additions/tree/main/hidden-visually) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
