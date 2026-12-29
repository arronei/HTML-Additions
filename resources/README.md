# Test resources

The conformance tests load `/resources/testharness.js` and its companions, as tests in
[web-platform-tests](https://github.com/web-platform-tests/wpt) do. This folder serves those paths outside a WPT
checkout. In WPT, the checkout's own files are served there instead, and this folder isn't used.

| File | What it is |
| --- | --- |
| `testharness.js`, `testdriver.js`, `testdriver-actions.js` | Unchanged copies from web-platform-tests at commit [`8935cc7204`](https://github.com/web-platform-tests/wpt/tree/8935cc7204a5769b98a35b75d43e4abe40203712/resources), under its [3-Clause BSD License](https://github.com/web-platform-tests/wpt/blob/8935cc7204a5769b98a35b75d43e4abe40203712/LICENSE.md). |
| `testharnessreport.js` | Loads a proposal's polyfill when the URL has `?polyfill` (also for a test in a folder under `tests/`, such as `tests/manual/`), with its own nonce so a test with a Content Security Policy can load it, and hands results to [tools/run-tests.mjs](../tools/run-tests.mjs). |
| `testdriver-vendor.js` | Connects `testdriver.js` to the input that `tools/run-tests.mjs` sends over the DevTools protocol. |
| `demo-polyfill.js` | Used by the demos, not by the tests. |
| `native-demo.js`, `native-demo.css` | Used by native demos (a proposal's `demo/` page), not by the tests. They load no polyfill: a banner says whether the browser implements the feature, and the page lists automated checks (PASS, FAIL, NOT SUPPORTED, UNCHANGED for behavior the feature mustn't change, and PASSES WITHOUT THE FEATURE for a broken check) and checks by eye with a reference, disabled where the feature or a row's precondition is missing. The script's header documents the API. |
| `requirements.js`, `requirements.css` | Used by the requirements pages (`<proposal>/tests/REQUIREMENTS.md`) on the website, not by the tests. They link each test file and subtest, explain the keywords and the — mark, and lay out the long table cells. `_layouts/default.html` loads them. |

## Updating the copies

The copies are pinned so that the tests run without a network connection and don't change when WPT does. To update
them, download the three files from a newer WPT commit, run `node tools/run-tests.mjs --polyfill`, and change the
commit in the table above.

```sh
for f in testharness.js testdriver.js testdriver-actions.js; do
  curl -o resources/$f https://raw.githubusercontent.com/web-platform-tests/wpt/<commit>/resources/$f
done
```
