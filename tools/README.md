# Tools

Scripts for maintaining the proposals. They aren't part of any proposal.

| Script | What it does |
| --- | --- |
| [chart-screenshots.mjs](chart-screenshots.mjs) | Regenerates the images in [chart-element/spec/images/](../chart-element/spec/images/) by screenshotting [chart-element/polyfill/demo.html](../chart-element/polyfill/demo.html) in headless Chrome, including hovered and keyboard-focused states. |
| [run-tests.mjs](run-tests.mjs) | Runs each proposal's `tests/` in headless Chrome and prints the results, and the reftests in `tests/reftests/` by screenshot. With `--polyfill`, it compares the failures with each proposal's `polyfill/expected-failures.json`, accepts either result for subtests in `polyfill/varying-results.json`, and `--update-expectations` rewrites those lists. With `--baseline`, it runs in a browser that doesn't implement the proposals (no polyfill) and fails if a subtest passes that isn't listed in the proposal's `tests/baseline-passes.json`, printing it as "passes without the feature", or if a listed one fails; a proposal without that file only gets warnings. See [Running the tests](#running-the-tests). |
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

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. They're written in
[web-platform-tests](https://web-platform-tests.org/) format, so they can move into WPT as they are, as `.tentative`
tests until the proposal is adopted:

- Tests that use `testdriver.js` send trusted input, such as key presses, clicks, and pastes, or read the
  accessibility tree.
- A proposal's `tests/resources/` folder has helpers and data that its tests share.
- A proposal's `tests/reftests/` folder has [reftests](https://web-platform-tests.org/writing-tests/reftests.html),
  for rendering that script can't read. Each page names a `-ref.html` page that must look the same. The runner
  compares screenshots of the two.

To run them in headless Chrome, with Node 22 or later:

```sh
node tools/run-tests.mjs                # against the browser alone
node tools/run-tests.mjs --polyfill     # against each proposal's polyfill
node tools/run-tests.mjs chart-element  # one proposal, or one file
node tools/run-tests.mjs --baseline     # in a stock browser: which tests pass without the feature
```

Set `CHROME` to the path of a browser build that implements the proposals. The runner serves this repository itself,
and [resources/](../resources/) holds a pinned copy of `testharness.js` and `testdriver.js`, so it needs no network
connection. With `--polyfill`, or `?polyfill` in a test's URL, each proposal's polyfill loads first. The
polyfills fail some tests, each where their READMEs list a limitation. Those subtests are listed in each proposal's
`polyfill/expected-failures.json`, and a `--polyfill` run fails only when a result differs from the lists. After a
change that is meant to alter them, run `node tools/run-tests.mjs --polyfill --update-expectations` and check the
difference. A subtest whose result with a polyfill depends on timing in the browser is listed in that proposal's
`polyfill/varying-results.json`, and either result is accepted. A test that passes in a browser without the feature proves
nothing, so `--baseline`, run in a stock Chrome, fails when a subtest passes that isn't in the proposal's
`tests/baseline-passes.json`, the deliberate no-regression guards, and prints it as "passes without the feature".
Proposals that don't have that file yet get warnings instead. [A workflow](https://github.com/arronei/HTML-Additions/blob/main/.github/workflows/checks.yml) runs the polyfill tests and builds every spec on each push.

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

## Building the specs

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```
