# Try The `rating` input type in Chromium

This folder holds a Chromium patch that implements [The `rating` input type](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`rating-input.patch`](rating-input.patch) · <a href="rating-input.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/HTML-Additions/diff/?patch=rating-input), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RatingInput` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 66/69 proposal tests; web_tests: All 7 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC beyond a new value in the existing FormControlType mojom enum (handled in every switch found; autofill treats it as non-fillable). Values are parsed with the existing ParseToDecimalForNumberType and Decimal arithmetic. The shadow tree size is capped at 100 symbols so a huge max can't build a huge DOM; the double-to-size conversion is clamped before the cast. Shadow DOM is only mutated from value/attribute change paths (UpdateView), not during style or layout; no script runs during style or layout. Events (input, change) fire from user input only, inside an EventQueueScope, as for type=range. GC members (row and fill elements) are Member<> / HeapVector and traced. Nothing cross-origin. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds <input type=rating> behind the RatingInput runtime feature (implied by HTMLAdditions). A new RatingInputType (and a kInputRating FormControlType) gives the Rating state: the value is a number or the empty string for no rating, sanitized by snapping to min/max/step with defaults 1, 5 and 1 (step base is the minimum, halves round up, step=any only clamps); changing min, max or step re-snaps the value. valueAsNumber, stepUp() and stepDown() apply. A mouse press picks the least rating value at or past the pressed point along the inline axis (right to left and vertical writing modes included), and pressing the current rating clears it; label clicks and click() don't rate. ArrowRight/ArrowUp, ArrowLeft/ArrowDown (mirrored in right to left), Home, End, Delete and Backspace set the rating without wrapping, firing input then change; a read-only rating is focusable but unchangeable. required fails while there is no rating, read-only bars validation, and a rating with no rating adds no form entry. The control is exposed as a radiogroup named by its labels. It renders as a row of star symbols in a user-agent shadow tree that share the content box equally, with each symbol's filled part (value minus i, clamped to 0..1) drawn over it, styled by a feature-gated block in html.css. The clearable attribute (reflected by HTMLInputElement.clearable) adds a clear button: a slot the size of one symbol after the last symbol, in the same row, there whether or not the button is shown. The button is shown (an × in the slot) while the rating is mutable, not required and has a value; clicking it clears the rating and fires input then change, and clicking the slot while the button isn't shown does nothing.

### Not implemented yet

- The `::rating-symbol` pseudo-element isn't implemented, so `content` can't change the symbol (always U+2605) and authors can't style the symbols directly.
- The fill color doesn't come from `accent-color`: the filled part uses a fixed UA color (#e8a317), the empty part uses `color` (GrayText by default). Forced colors use Highlight and GrayText.
- The radios inside the group aren't exposed to accessibility: no per-rating radio objects, no "3 of 5" or `<datalist>` option names, no active-descendant focus, no read-only accessible description. The `list` attribute is ignored (DataList() returns null for this type).
- No dragging or hover preview across the symbols (optional in the spec).
- At most 100 symbols are drawn (the spec leaves a limit open); pointer picking uses the drawn count.
- A partly filled symbol is clipped over the symbol's box, not the glyph's own ink box, so a 50% fill may not look exactly half of the star.
- Not verified by building: the new FormControlType value also needed cases in components/autofill (form_autofill_util.cc), components/optimization_guide (page_content_proto_util.cc) and chrome/browser/ui/autofill (autofill_context_menu_utils.cc); any other exhaustive switch over blink::mojom::FormControlType outside the files searched would break the build. Unit tests that enumerate form control types (e.g. html_form_control_element_test.cc) don't list the new type.
- The clear button isn't exposed to accessibility (the spec maps it to a "Clear rating" button in the group while it is shown): the whole shadow row is aria-hidden.
- `::clear-icon` isn't implemented: the clear button always draws U+2715 at 0.6em in the empty color, and authors can't restyle it.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/rating-input 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/rating-input.patch
```

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other HTML Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable HTML Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `chrome/browser/ui/autofill/autofill_context_menu_utils.cc`
- `components/autofill/content/renderer/form_autofill_util.cc`
- `components/optimization_guide/content/browser/page_content_proto_util.cc`
- `third_party/blink/public/mojom/forms/form_control_type.mojom`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/html_input_element.idl`
- `third_party/blink/renderer/core/html/forms/input_type.cc`
- `third_party/blink/renderer/core/html/forms/input_type.h`
- `third_party/blink/renderer/core/html/forms/input_type_names.json5`
- `third_party/blink/renderer/core/html/forms/rating_input_type.cc`
- `third_party/blink/renderer/core/html/forms/rating_input_type.h`
- `third_party/blink/renderer/core/html/html_attribute_names.json5`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/rating-input/README.md`
- `third_party/blink/web_tests/wpt_internal/rating-input/accessibility.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/clearable.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/pointer.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/resources/fixture.js`
- `third_party/blink/web_tests/wpt_internal/rating-input/submission.html`
- `third_party/blink/web_tests/wpt_internal/rating-input/value.html`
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
out/Default/chrome --enable-blink-features=RatingInput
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RatingInput node tools/run-tests.mjs rating-input
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/rating-input/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RatingInput wpt_internal/rating-input
```

## Changes since the last patch

Second patch (2026-12-17): added the clearable attribute and its clear button (the clearable IDL attribute, the slot in the shadow row, pointer hit-testing that counts the slot, and html.css for the slot), for the new clearable.html test. Resynced wpt_internal with the proposal's tests (clearable.html, README.md) and added edge cases for adding and removing clearable, required and readonly changing, and the symbol count.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/HTML-Additions/issues) with "rating-input patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
