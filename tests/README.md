# Tests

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

The tests don't run from this site: a page can't send trusted key presses and clicks to itself. Use the runner in this
repository, or web-platform-tests, both below. To try a proposal by hand instead, open its demo from the
[home page](../).

## Run them in headless Chrome

With Node 22 or later, from this repository:

```sh
node tools/run-tests.mjs                # against the browser alone
node tools/run-tests.mjs --polyfill     # against each proposal's polyfill
node tools/run-tests.mjs chart-element  # one proposal, or one file
node tools/run-tests.mjs --baseline     # in a stock browser: which tests pass without the feature
```

Set `CHROME` to the path of a browser build that implements the proposals. The runner serves this repository itself,
and [resources/](../resources/) holds a pinned copy of `testharness.js` and `testdriver.js`, so it needs no network
connection.

To test a Chromium built with one of the [daily patches](../daily-patch/#build-and-test-it-in-chromium), turn on the patch's flag too.

## What the results mean

**With a polyfill.** With `--polyfill`, or `?polyfill` in a test's URL, each proposal's polyfill loads first. The
polyfills fail some tests, each where their READMEs list a limitation. Those subtests are listed in each proposal's
`polyfill/expected-failures.json`, and a `--polyfill` run fails only when a result differs from the lists. After a
change that is meant to alter them, run `node tools/run-tests.mjs --polyfill --update-expectations` and check the
difference. A subtest whose result with a polyfill depends on timing in the browser is listed in that proposal's
`polyfill/varying-results.json`, and either result is accepted.

**Without the feature.** A test that passes in a browser without the feature proves
nothing, so `--baseline`, run in a stock Chrome, fails when a subtest passes that isn't in the proposal's
`tests/baseline-passes.json`, the deliberate no-regression guards, and prints it as "passes without the feature".
Proposals that don't have that file yet get warnings instead.

[A workflow](https://github.com/arronei/HTML-Additions/blob/main/.github/workflows/checks.yml) runs the polyfill tests and builds every spec on each push.

## Run them in web-platform-tests

Put this repository inside a web-platform-tests checkout, start its server, and open a test:

```sh
git clone https://github.com/web-platform-tests/wpt
git clone https://github.com/arronei/HTML-Additions wpt/html-additions
cd wpt
./wpt make-hosts-file | sudo tee -a /etc/hosts
./wpt serve
# then open http://web-platform.test:8000/html-additions/<proposal>/tests/<test>.html
```

Or run them in a browser with `./wpt run <browser> html-additions/`. Tests that use `testdriver.js` need `./wpt run`.

## Each proposal's tests

Each page lists the proposal's test files and what they check. The requirements list says which tests check each
requirement in the spec, and which requirements have no test.

### Forms and inputs

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Rating input](../rating-input/) | [Tests](../rating-input/tests/) | [What the spec requires](../rating-input/tests/REQUIREMENTS.md) |
| [Switch element](../switch-element/) | [Tests](../switch-element/tests/) | [What the spec requires](../switch-element/tests/REQUIREMENTS.md) |
| [Toggle buttons](../toggle-button/) | [Tests](../toggle-button/tests/) | [What the spec requires](../toggle-button/tests/REQUIREMENTS.md) |
| [Range with several thumbs](../range-multiple/) | [Tests](../range-multiple/tests/) | [What the spec requires](../range-multiple/tests/REQUIREMENTS.md) |
| [Range with several thumbs: version 2](../range-multiple-v2/) | [Tests](../range-multiple-v2/tests/) | [What the spec requires](../range-multiple-v2/tests/REQUIREMENTS.md) |
| [Select multiple](../select-multiple/) | [Tests](../select-multiple/tests/) | [What the spec requires](../select-multiple/tests/REQUIREMENTS.md) |
| [Filterable select](../filterable-select/) | [Tests](../filterable-select/tests/) | [What the spec requires](../filterable-select/tests/REQUIREMENTS.md) |
| [Clearable attribute](../clearable-attribute/) | [Tests](../clearable-attribute/tests/) | [What the spec requires](../clearable-attribute/tests/REQUIREMENTS.md) |
| [Reveal attribute](../reveal-attribute/) | [Tests](../reveal-attribute/tests/) | [What the spec requires](../reveal-attribute/tests/REQUIREMENTS.md) |
| [Richtext attribute](../richtext-attribute/) | [Tests](../richtext-attribute/tests/) | [What the spec requires](../richtext-attribute/tests/REQUIREMENTS.md) |
| [Linked form controls](../linked-form-controls/) | [Tests](../linked-form-controls/tests/) | [What the spec requires](../linked-form-controls/tests/REQUIREMENTS.md) |
| [Collector element](../collector-element/) | [Tests](../collector-element/tests/) | [What the spec requires](../collector-element/tests/REQUIREMENTS.md) |

### Form behavior

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Autosave attribute](../autosave-attribute/) | [Tests](../autosave-attribute/tests/) | [What the spec requires](../autosave-attribute/tests/REQUIREMENTS.md) |
| [Confirm attribute](../confirm-attribute/) | [Tests](../confirm-attribute/tests/) | [What the spec requires](../confirm-attribute/tests/REQUIREMENTS.md) |
| [Pending forms](../pending-forms/) | [Tests](../pending-forms/tests/) | [What the spec requires](../pending-forms/tests/REQUIREMENTS.md) |
| [Fielderror element](../fielderror-element/) | [Tests](../fielderror-element/tests/) | [What the spec requires](../fielderror-element/tests/REQUIREMENTS.md) |
| [Matchvalue attribute](../matchvalue-attribute/) | [Tests](../matchvalue-attribute/tests/) | [What the spec requires](../matchvalue-attribute/tests/REQUIREMENTS.md) |
| [Enabledby attribute](../enabledby-attribute/) | [Tests](../enabledby-attribute/tests/) | [What the spec requires](../enabledby-attribute/tests/REQUIREMENTS.md) |
| [Relation attribute](../relation-attribute/) | [Tests](../relation-attribute/tests/) | [What the spec requires](../relation-attribute/tests/REQUIREMENTS.md) |
| [Formatter attribute](../formatter-attribute/) | [Tests](../formatter-attribute/tests/) | [What the spec requires](../formatter-attribute/tests/REQUIREMENTS.md) |
| [JSON form submission](../json-enctype/) | [Tests](../json-enctype/tests/) | [What the spec requires](../json-enctype/tests/REQUIREMENTS.md) |

### Page structure

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Tabs element](../tabs-element/) | [Tests](../tabs-element/tests/) | [What the spec requires](../tabs-element/tests/REQUIREMENTS.md) |
| [Tabs element: version 2](../tabs-element-v2/) | [Tests](../tabs-element-v2/tests/) | [What the spec requires](../tabs-element-v2/tests/REQUIREMENTS.md) |
| [Tree element](../tree-element/) | [Tests](../tree-element/tests/) | [What the spec requires](../tree-element/tests/REQUIREMENTS.md) |
| [Tree element: selection](../tree-selection/) | [Tests](../tree-selection/tests/) | Not listed yet |
| [Openable attribute](../openable-attribute/) | [Tests](../openable-attribute/tests/) | [What the spec requires](../openable-attribute/tests/REQUIREMENTS.md) |
| [Toolbar element](../toolbar-element/) | [Tests](../toolbar-element/tests/) | [What the spec requires](../toolbar-element/tests/REQUIREMENTS.md) |
| [Toasts](../toasts/) | [Tests](../toasts/tests/) | [What the spec requires](../toasts/tests/REQUIREMENTS.md) |
| [Note element](../note-element/) | [Tests](../note-element/tests/) | [What the spec requires](../note-element/tests/REQUIREMENTS.md) |
| [Visually hidden content](../hidden-visually/) | [Tests](../hidden-visually/tests/) | [What the spec requires](../hidden-visually/tests/REQUIREMENTS.md) |

### Content and media

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Chart element](../chart-element/) | [Tests](../chart-element/tests/) | [What the spec requires](../chart-element/tests/REQUIREMENTS.md) |
| [Highlight attribute](../highlight-attribute/) | [Tests](../highlight-attribute/tests/) | [What the spec requires](../highlight-attribute/tests/REQUIREMENTS.md) |
| [Line numbers and marked lines](../line-numbers/) | [Tests](../line-numbers/tests/) | [What the spec requires](../line-numbers/tests/REQUIREMENTS.md) |
| [Image placeholders](../image-placeholder-attribute/) | [Tests](../image-placeholder-attribute/tests/) | [What the spec requires](../image-placeholder-attribute/tests/REQUIREMENTS.md) |
| [Click-to-load iframes](../iframe-poster/) | [Tests](../iframe-poster/tests/) | [What the spec requires](../iframe-poster/tests/REQUIREMENTS.md) |

### Data and templates

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Include element](../include-element/) | [Tests](../include-element/tests/) | [What the spec requires](../include-element/tests/REQUIREMENTS.md) |
| [JSON templates](../json-templates/) | [Tests](../json-templates/tests/) | [What the spec requires](../json-templates/tests/REQUIREMENTS.md) |
| [Format attribute](../format-attribute/) | [Tests](../format-attribute/tests/) | [What the spec requires](../format-attribute/tests/REQUIREMENTS.md) |

### Navigation and interaction

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Autocurrent attribute](../autocurrent-attribute/) | [Tests](../autocurrent-attribute/tests/) | [What the spec requires](../autocurrent-attribute/tests/REQUIREMENTS.md) |
| [Link delegation](../link-delegation/) | [Tests](../link-delegation/tests/) | [What the spec requires](../link-delegation/tests/REQUIREMENTS.md) |
| [More built-in commands](../builtin-commands/) | [Tests](../builtin-commands/tests/) | [What the spec requires](../builtin-commands/tests/REQUIREMENTS.md) |
| [Scrollsync attribute](../scrollsync-attribute/) | [Tests](../scrollsync-attribute/tests/) | [What the spec requires](../scrollsync-attribute/tests/REQUIREMENTS.md) |
