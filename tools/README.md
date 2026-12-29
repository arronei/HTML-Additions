# Tools

Scripts for maintaining the proposals. They aren't part of any proposal.

| Script | What it does |
| --- | --- |
| [chart-screenshots.mjs](chart-screenshots.mjs) | Regenerates the images in [chart-element/spec/images/](../chart-element/spec/images/) by screenshotting [chart-element/polyfill/demo.html](../chart-element/polyfill/demo.html) in headless Chrome, including hovered and keyboard-focused states. |
| [figure-screenshots.mjs](figure-screenshots.mjs) | Regenerates the images in the named proposals' `spec/images/` from each one's `polyfill/figures.html`, a page with only the spec's figures. Each `.shot` on the page becomes an image. New images should use this script. Run it with `node tools/figure-screenshots.mjs <proposal>…`. |
| [run-tests.mjs](run-tests.mjs) | Runs each proposal's `tests/` in headless Chrome and prints the results, and the reftests in `tests/reftests/` by screenshot. With `--polyfill`, it compares the failures with each proposal's `polyfill/expected-failures.json`, accepts either result for subtests in `polyfill/varying-results.json`, and `--update-expectations` rewrites those lists. With `--baseline`, it runs in a browser that doesn't implement the proposals (no polyfill) and fails if a subtest passes that isn't listed in the proposal's `tests/baseline-passes.json`, printing it as "passes without the feature", or if a listed one fails; a proposal without that file only gets warnings. See [Tests](../tests/). |
| [compare-screenshots.mjs](compare-screenshots.mjs) | Compares a reftest's screenshot with its reference's, for `run-tests.mjs`. Text may sit a fraction of a pixel apart in the two; a wrong color, missing text, or a larger move is a difference. |
| [chrome.mjs](chrome.mjs) | Launches headless Chrome and talks to it over the DevTools protocol, for the other scripts. Set `CHROME` to use a Chrome that isn't in a standard location. It hides scrollbars unless a script passes `{ scrollbars: true }`. |
| [relation-screenshots.mjs](relation-screenshots.mjs) | Regenerates the images in [relation-attribute/spec/images/](../relation-attribute/spec/images/) from [relation-attribute/polyfill/demo.html](../relation-attribute/polyfill/demo.html) the same way. Run it with `node tools/relation-screenshots.mjs`. |
| [scrollsync-screenshots.mjs](scrollsync-screenshots.mjs) | Regenerates the images in [scrollsync-attribute/spec/images/](../scrollsync-attribute/spec/images/) from [scrollsync-attribute/polyfill/demo.html](../scrollsync-attribute/polyfill/demo.html) the same way, after scrolling one pane in each example. It shows scrollbars, so their thumbs show where the panes are. Run it with `node tools/scrollsync-screenshots.mjs`. |
| [select-multiple-screenshots.mjs](select-multiple-screenshots.mjs) | Regenerates the images in [select-multiple/spec/images/](../select-multiple/spec/images/) from [select-multiple/polyfill/figures.html](../select-multiple/polyfill/figures.html), opening each select's picker for its picture. Needs a Chrome that supports base appearance for `<select multiple size="1">`, such as Chrome 159, and turns on the flag for it. Run it with `node tools/select-multiple-screenshots.mjs`. |
| [switch-screenshots.mjs](switch-screenshots.mjs) | Regenerates the images in [switch-element/spec/images/](../switch-element/spec/images/) from [switch-element/polyfill/figures.html](../switch-element/polyfill/figures.html), a page with only the spec's figures. Run it with `node tools/switch-screenshots.mjs`. |

## `chart-screenshots.mjs`

Needs Node 22 or later and Chrome. It has no dependencies, and uses the Chrome DevTools protocol directly. Run it
from anywhere:

```sh
node tools/chart-screenshots.mjs
```

If Chrome isn't in a standard location, set `CHROME` to its path first. The script prints each image's size in CSS
pixels. If a size changes, update the matching `width` and `height` attributes in
[chart-element/spec/index.bs](../chart-element/spec/index.bs), then rebuild the spec.

To add an image, wrap the example in `demo.html` in a `<div class="shot" id="shot-…">`, add a `shoot()` call to the
script, and reference the new file from `index.bs`.

## Running the tests

The [Tests](../tests/) page says how to run the tests, in headless Chrome or in a web-platform-tests checkout.

## Building the specs

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

For a new spec, copy `copyright.include` from another proposal's `spec/` folder, change the title in it, and add
`Local Boilerplate: copyright yes` to the metadata in `index.bs`. Without them, Bikeshed marks the spec as CC0.
