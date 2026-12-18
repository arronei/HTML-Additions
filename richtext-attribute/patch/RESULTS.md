# The `richtext` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 114/339 proposal tests; web_tests: 2 tests ran as expected, 10 didn't: New failures: wpt_internal/richtext-attribute/sanitize.html, wpt_internal/richtext-attribute/form-attributes.html, wpt_internal/richtext-attribute/locked.html, wpt_internal/richtext-attribute/value.html, wpt_internal/richtext-attribute/length.html, wpt_internal/richtext-attribute/selection.html, wpt_internal/richtext-attribute/allow.html, wpt_internal/richtext-attribute/format.html, wpt_internal/richtext-attribute/state.html, wpt_internal/richtext-attribute/editing.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/richtext-attribute`.

Ran 2026-12-18 05:36 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.4 minutes.

25 tests: 4 passed, 1 skipped, 20 failed.

### Didn't pass or didn't run

- `richtext-attribute/tests/allow.html`: **failed** (9/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  an empty richtext-allow allows no format, only paragraphs and line breaks
  assert_equals: only text expected "<p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>b</p><p>a</p><p>a</p><p>b</p><p>a</p><p>b</p>" but got "<p><strong>a</strong></p><p><em>a</em></p><p><a href=\"/x\">a</a></p><h3>a</h3><ul><li>a</li></ul><ol><li>b</li></ol><blockquote><p>a</p></blockquote><p><code>a</code></p><pre><code>b</code></pre><table><thead><tr><th>a</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table>"
  FAIL  without the bold token, bold is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><strong>a</strong></p>"
  FAIL  without the italic token, italic is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><em>a</em></p>"
  FAIL  without the link token, link is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><a href=\"/x\">a</a></p>"
  FAIL  without the heading token, heading is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<h3>a</h3>"
  FAIL  without the list token, list is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p><p>b</p>" but got "<ul><li>a</li></ul><ol><li>b</li></ol>"
  FAIL  without the quote token, quote is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<blockquote><p>a</p></blockquote>"
  FAIL  without the code token, code is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p><p>b</p>" but got "<p><code>a</code></p><pre><code>b</code></pre>"
  FAIL  without the table token, table is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected "<p>a</p><p>b</p>" but got "<table><thead><tr><th>a</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table>"
  FAIL  unknown tokens are ignored
  assert_equals: unknown tokens are ignored, and tokens are case sensitive expected "<p><strong>a</strong> b</p>" but got "<p><strong>a</strong> <em>b</em></p>"
  FAIL  markdown: richtext-allow limits the formats
  assert_equals: markdown is limited too expected "T\n\n**a** b c\n\nd" but got "# T\n\n**a** _b_ [c](/x)\n\n- d"
  FAIL  format() returns false for a disallowed format, and fires no beforeinput
  assert_equals: an allowed format works expected true but got false
  ```
  </details>
- `wpt_internal/richtext-attribute/format.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Found 58 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] format("bold", {}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("italic", {}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("link", {"href":"https://a.test/"}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("link", {"href":"/relative"}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("heading", {"level":1}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("heading", {"level":6}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format("list", {}) formats the selection
  ```
  </details>
- `wpt_internal/richtext-attribute/allow.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] an empty richtext-allow allows no format, only paragraphs and line breaks
    assert_equals: only text expected "<p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>b</p><p>a</p><p>a</p><p>b</p><p>a</p><p>b</p>" but got "<p><strong>a</strong></p><p><em>a</em></p><p><a href=\\"/x\\">a</a></p><h3>a</h3><ul><li>a</li></ul><ol><li>b</li></ol><blockquote><p>a</p></blockquote><p><code>a</code></p><pre><code>b</code></pre><table><thead><tr><th>a</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table>"
  [FAIL] without the bold token, bold is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><strong>a</strong></p>"
  [FAIL] without the italic token, italic is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><em>a</em></p>"
  [FAIL] without the link token, link is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<p><a href=\\"/x\\">a</a></p>"
  [FAIL] without the heading token, heading is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<h3>a</h3>"
  [FAIL] without the list token, list is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p><p>b</p>" but got "<ul><li>a</li></ul><ol><li>b</li></ol>"
  [FAIL] without the quote token, quote is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected "<p>a</p>" but got "<blockquote><p>a</p></blockquote>"
  ```
  </details>
- `wpt_internal/richtext-attribute/selection.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] setSelectionRange() and the offsets count visible text, not the value
    assert_array_equals: the end is clamped to the text length expected property 1 to be 14 but got 44 (expected array [0, 14] got [0, 44])
  [FAIL] html: valueText is the visible text that the offsets count
    assert_equals: the visible text expected "Some bold\\ntext" but got "<p>Some <strong>bold</strong></p><ul><li>text</li></ul>"
  [FAIL] markdown: valueText is the visible text that the offsets count
    assert_equals: the visible text expected "Some bold\\ntext" but got "Some **bold**\\n\\n- text"
  [FAIL] setting value puts the caret at the end, and focus() keeps the selection
    assert_array_equals: setting value moves the caret to the end expected property 0 to be 5 but got 18 (expected array [5, 5] got [18, 18])
  [FAIL] html: setRangeText("X", 6, 8) in "<p>Some <strong>bold</strong></p><p>text</p>"
    assert_equals: expected "<p>Some <strong>bXd</strong></p><p>text</p>" but got "<p>SomX<strong>bold</strong></p><p>text</p>"
  [FAIL] markdown: setRangeText("X", 6, 8) in "Some **bold**\\n\\ntext"
    assert_equals: expected "Some **bXd**\\n\\ntext" but got "Some *Xold**\\n\\ntext"
  [FAIL] html: setRangeText("X", 1, 4) in "<p>ab</p><p>cd</p>"
    assert_equals: expected "<p>aXd</p>" but got "<Xb</p><p>cd</p>"
  ```
  </details>
- `wpt_internal/richtext-attribute/length.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] html: textLength of "<p>abc</p>" is 3
    assert_equals: expected 3 but got 10
  [FAIL] html: textLength of "<p><strong>abc</strong> <em>d</em></p>" is 5
    assert_equals: expected 5 but got 38
  [FAIL] html: textLength of "<p>ab</p><p>cd</p>" is 5
    assert_equals: expected 5 but got 18
  [FAIL] html: textLength of "<p>a<br>b</p>" is 3
    assert_equals: expected 3 but got 13
  [FAIL] html: textLength of "<p><a href=\\"https://very-long-address.test/\\">link</a></p>" is 4
    assert_equals: expected 4 but got 57
  [FAIL] html: textLength of "<ul><li>a</li><li>b</li></ul>" is 3
    assert_equals: expected 3 but got 29
  [FAIL] html: textLength of "<h2>ab</h2><p>c</p>" is 4
    assert_equals: expected 4 but got 19
  ```
  </details>
- `wpt_internal/richtext-attribute/value.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Found 49 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] html: setting "<div>a <b>b</b> <i>c</i></div>" reads back as the canonical form
    assert_equals: expected "<p>a <strong>b</strong> <em>c</em></p>" but got "<div>a <b>b</b> <i>c</i></div>"
  [FAIL] html: setting "<ol start=\\"1\\"><li>a</li></ol>" reads back as the canonical form
    assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\\"1\\"><li>a</li></ol>"
  [FAIL] html: setting "<ol start=\\"-2\\"><li>a</li></ol>" reads back as the canonical form
    assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\\"-2\\"><li>a</li></ol>"
  [FAIL] html: setting "<ol start=\\"3x\\"><li>a</li></ol>" reads back as the canonical form
    assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\\"3x\\"><li>a</li></ol>"
  [FAIL] html: setting "<ol start=\\"1000000000\\"><li>a</li></ol>" reads back as the canonical form
    assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\\"1000000000\\"><li>a</li></ol>"
  [FAIL] html: setting "<ul start=\\"3\\"><li>a</li></ul>" reads back as the canonical form
    assert_equals: expected "<ul><li>a</li></ul>" but got "<ul start=\\"3\\"><li>a</li></ul>"
  [FAIL] html: setting "<table><tr><th>a</th><th>b</th></tr><tr><td>1</td><td>2</td></tr></table>" reads back as the canonical form
  ```
  </details>
- `wpt_internal/richtext-attribute/locked.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Found 42 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] html: a locked piece loses event handlers, style, id, name, and class
    assert_equals: expected "<p><img src=\\"x.png\\"> <del>f</del></p>" but got "<p><img src=\\"x.png\\" onerror=\\"pwned++\\" onload=\\"pwned++\\" style=\\"position: fixed\\" id=\\"a\\" name=\\"b\\" class=\\"c\\"> <del onclick=\\"pwned++\\" id=\\"d\\" class=\\"e\\">f</del></p>"
  [FAIL] html: a locked piece loses an image's javascript: URL, keeping the image
    assert_equals: expected "<p><img alt=\\"a\\"></p>" but got "<p><img alt=\\"a\\" src=\\"javascript:pwned++\\"></p>"
  [FAIL] html: a locked piece loses an image's data: URL
    assert_equals: expected "<p><img alt=\\"a\\"></p>" but got "<p><img alt=\\"a\\" src=\\"data:image/svg+xml,<svg onload=pwned++>\\"></p>"
  [FAIL] html: a locked piece loses a cite that is not a web URL
    assert_equals: expected "<p><q>a</q></p>" but got "<p><q cite=\\"javascript:pwned++\\">a</q></p>"
  [FAIL] html: a locked piece loses a script inside a locked piece, with its text
    assert_equals: expected "<p><del>ab</del></p>" but got "<p><del>a<script>pwned++</script>b</del></p>"
  [FAIL] html: a locked piece loses the content of a video
    assert_equals: expected "<p><video src=\\"a.mp4\\"></video></p>" but got "<p><video src=\\"a.mp4\\"><source src=\\"b.mp4\\">fallback <a href=\\"/c\\">link</a></video></p>"
  [FAIL] html: a locked piece loses a rule's attributes
  ```
  </details>
- `wpt_internal/richtext-attribute/form-attributes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] html: wrap="hard" adds no newlines to the submitted value
    assert_equals: expected "<p>one two three four five six</p>" but got "<p>on\\ne two \\nthree \\nfour \\nfive \\nsix</\\np>"
  [FAIL] markdown: wrap="hard" adds no newlines to the submitted value
    assert_equals: expected "one two three four five six" but got "one \\ntwo \\nthree \\nfour \\nfive \\nsix"
  [FAIL] dirname sends the direction for right-to-left text after markup
    assert_equals: expected "rtl" but got "ltr"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/richtext-attribute/sanitize.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] html: setting value removes an event handler
    assert_equals: expected "<p>a</p>" but got "<p onclick=\\"pwned++\\">a</p>"
  [FAIL] html: setting value removes an attribute that is not href
    assert_equals: expected "<p>a</p>" but got "<p id=\\"x\\" class=\\"y\\" style=\\"color: red\\" title=\\"t\\">a</p>"
  [FAIL] html: setting value removes a script, with its text
    assert_equals: expected "<p>ab</p>" but got "<p>a<script>pwned++</script>b</p>"
  [FAIL] html: setting value removes a style element, with its text
    assert_equals: expected "<p>a</p>" but got "<style>p { color: red }</style><p>a</p>"
  [FAIL] html: setting value removes an image's event handler, keeping the image as a locked piece
    assert_equals: expected "<p>a<img src=\\"x\\">b</p>" but got "<p>a<img src=\\"x\\" onerror=\\"pwned++\\">b</p>"
  [FAIL] html: setting value removes an image, when locked pieces are not allowed
    assert_equals: expected "<p>ab</p>" but got "<p>a<img src=\\"x\\" onerror=\\"pwned++\\">b</p>"
  [FAIL] html: setting value removes an iframe
    assert_equals: expected "<p>a</p>" but got "<p>a</p><iframe src=\\"about:blank\\"></iframe>"
  ```
  </details>
- `wpt_internal/richtext-attribute/state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] changing html to markdown and back converts the content, keeping its formatting
    assert_equals: to markdown expected "## T\\n\\na **b** _c_ [l](/x)\\n\\n- one\\n\\n> q\\n\\n```\\nx\\n```\\n\\n| h |\\n| --- |\\n| i |" but got "<h2>T</h2><p>a <strong>b</strong> <em>c</em> <a href=\\"/x\\">l</a></p><ul><li>one</li></ul><blockquote><p>q</p></blockquote><pre><code>x</code></pre><table><thead><tr><th>h</th></tr></thead><tbody><tr><td>i</td></tr></tbody></table>"
  [FAIL] adding richtext to a plain text field parses its text in the new format
    assert_equals: switching converts, so the formatting stays expected "<p>a <strong>b</strong> and <em>c</em></p>" but got "a **b** and _c_"
  [FAIL] changing richtext-allow sanitizes the content again
    assert_equals: sanitized again, keeping text expected "<p>T</p><p><strong>a</strong> b c</p>" but got "<h2>T</h2><p><strong>a</strong> <em>b</em> <a href=\\"/x\\">c</a></p>"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/richtext-attribute/editing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] typing fires beforeinput and input on the textarea, and changes the value
    assert_equals: the typed text is in the value expected "<p>hi</p>" but got "hi"
  [FAIL] canceling beforeinput stops the user's edit
    assert_equals: the canceled key did nothing expected "<p>ab</p>" but got "ab"
  [FAIL] the bold shortcut fires beforeinput formatBold and applies bold
    assert_array_equals: beforeinput formatBold expected property 0 to be "formatBold" but got "insertText" (expected array ["formatBold"] got ["insertText"])
  [FAIL] the shortcut for a disallowed format does nothing
    assert_array_equals: no beforeinput for a disallowed format lengths differ, expected array [] length 0, got ["insertText"] length 1
  [FAIL] a page restricts a format by canceling its beforeinput
    assert_equals: canceled expected "<p>word</p>" but got "b"
  [FAIL] maxlength stops typing at the limit, counted in visible text
    assert_equals: typing stops at maxlength expected "<p>abcde</p>" but got "abcde"
  [FAIL] maxlength counts visible text, not markup
    assert_equals: markup does not count expected 4 but got 74
  ```
  </details>
- `richtext-attribute/tests/state.html`: **failed** (3/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  changing html to markdown and back converts the content, keeping its formatting
  assert_equals: to markdown expected "## T\n\na **b** _c_ [l](/x)\n\n- one\n\n> q\n\n```\nx\n```\n\n| h |\n| --- |\n| i |" but got "<h2>T</h2><p>a <strong>b</strong> <em>c</em> <a href=\"/x\">l</a></p><ul><li>one</li></ul><blockquote><p>q</p></blockquote><pre><code>x</code></pre><table><thead><tr><th>h</th></tr></thead><tbody><tr><td>i</td></tr></tbody></table>"
  FAIL  adding richtext to a plain text field parses its text in the new format
  assert_equals: switching converts, so the formatting stays expected "<p>a <strong>b</strong> and <em>c</em></p>" but got "a **b** and _c_"
  FAIL  changing richtext-allow sanitizes the content again
  assert_equals: sanitized again, keeping text expected "<p>T</p><p><strong>a</strong> b c</p>" but got "<h2>T</h2><p><strong>a</strong> <em>b</em> <a href=\"/x\">c</a></p>"
  ```
  </details>
- `richtext-attribute/tests/selection.html`: **failed** (7/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  setSelectionRange() and the offsets count visible text, not the value
  assert_array_equals: the end is clamped to the text length expected property 1 to be 14 but got 44 (expected array [0, 14] got [0, 44])
  FAIL  html: valueText is the visible text that the offsets count
  assert_equals: the visible text expected "Some bold\ntext" but got "<p>Some <strong>bold</strong></p><ul><li>text</li></ul>"
  FAIL  markdown: valueText is the visible text that the offsets count
  assert_equals: the visible text expected "Some bold\ntext" but got "Some **bold**\n\n- text"
  FAIL  setting value puts the caret at the end, and focus() keeps the selection
  assert_array_equals: setting value moves the caret to the end expected property 0 to be 5 but got 18 (expected array [5, 5] got [18, 18])
  FAIL  html: setRangeText("X", 6, 8) in "<p>Some <strong>bold</strong></p><p>text</p>"
  assert_equals: expected "<p>Some <strong>bXd</strong></p><p>text</p>" but got "<p>SomX<strong>bold</strong></p><p>text</p>"
  FAIL  markdown: setRangeText("X", 6, 8) in "Some **bold**\n\ntext"
  assert_equals: expected "Some **bXd**\n\ntext" but got "Some *Xold**\n\ntext"
  FAIL  html: setRangeText("X", 1, 4) in "<p>ab</p><p>cd</p>"
  assert_equals: expected "<p>aXd</p>" but got "<Xb</p><p>cd</p>"
  FAIL  html: setRangeText("X", 2, 3) in "<p>a<br>b</p>"
  assert_equals: expected "<p>a<br>X</p>" but got "<pXa<br>b</p>"
  FAIL  html: setRangeText("X", 2, 3) in "<ul><li>a</li><li>b</li></ul>"
  assert_equals: expected "<ul><li>a</li><li>X</li></ul>" but got "<uX><li>a</li><li>b</li></ul>"
  FAIL  setRangeText() turns each newline into a line break
  assert_equals: expected "<p>a1<br>2b</p>" but got "<1\n2p>ab</p>"
  FAIL  setRangeText() with one argument replaces the selection, as plain text
  assert_equals: expected "<p>a&lt;b&gt;x&lt;/b&gt;b</p>" but got "<<b>x</b>p>ab</p>"
  ```
  </details>
- `richtext-attribute/tests/sanitize.html`: **failed** (10/29 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  html: setting value removes an event handler
  assert_equals: expected "<p>a</p>" but got "<p onclick=\"pwned++\">a</p>"
  FAIL  html: setting value removes an attribute that is not href
  assert_equals: expected "<p>a</p>" but got "<p id=\"x\" class=\"y\" style=\"color: red\" title=\"t\">a</p>"
  FAIL  html: setting value removes a script, with its text
  assert_equals: expected "<p>ab</p>" but got "<p>a<script>pwned++</script>b</p>"
  FAIL  html: setting value removes a style element, with its text
  assert_equals: expected "<p>a</p>" but got "<style>p { color: red }</style><p>a</p>"
  FAIL  html: setting value removes an image's event handler, keeping the image as a locked piece
  assert_equals: expected "<p>a<img src=\"x\">b</p>" but got "<p>a<img src=\"x\" onerror=\"pwned++\">b</p>"
  FAIL  html: setting value removes an image, when locked pieces are not allowed
  assert_equals: expected "<p>ab</p>" but got "<p>a<img src=\"x\" onerror=\"pwned++\">b</p>"
  FAIL  html: setting value removes an iframe
  assert_equals: expected "<p>a</p>" but got "<p>a</p><iframe src=\"about:blank\"></iframe>"
  FAIL  html: setting value removes form controls
  assert_equals: expected "<p>a</p>" but got "<p>a</p><input value=\"x\"><button>b</button><select><option>c</option></select>"
  FAIL  html: setting value removes svg and math
  assert_equals: expected "<p>a</p>" but got "<p>a</p><svg><script>pwned++</script></svg><math><mi>x</mi></math>"
  FAIL  html: setting value removes unknown elements, keeping their text
  assert_equals: expected "<p>abc</p>" but got "<p>a<custom-element>b</custom-element><span style=\"color: red\">c</span></p>"
  FAIL  html: setting value removes a link with a javascript: URL, keeping its text
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"javascript:pwned++\">a</a></p>"
  FAIL  html: setting value removes a link with a mixed case javascript: URL
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"JaVaScRiPt:pwned++\">a</a></p>"
  FAIL  html: setting value removes a link with a tab in the scheme
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"java&#9;script:pwned++\">a</a></p>"
  FAIL  html: setting value removes a link with a data: URL
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"data:text/html,x\">a</a></p>"
  FAIL  html: setting value removes a link with a file: URL
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"file:///etc/passwd\">a</a></p>"
  FAIL  html: setting value removes a link with an ftp: URL
  assert_equals: expected "<p>a</p>" but got "<p><a href=\"ftp://a.test/\">a</a></p>"
  FAIL  html: setting value removes a link attribute that is not href
  assert_equals: expected "<p><a href=\"/x\">a</a></p>" but got "<p><a href=\"/x\" target=\"_blank\" rel=\"opener\" onclick=\"pwned++\">a</a></p>"
  FAIL  the child text, the default value, is sanitized
  assert_equals: expected "<p>ab</p>" but got "<p onclick=\"pwned++\">a<script>pwned++</script><a href=\"javascript:pwned++\">b</a></p>"
  FAIL  markdown: raw HTML is sanitized, GFM's filtered tags such as script stay text, and unsafe link URLs are removed
  assert_equals: expected "<p><strong>x</strong> and &lt;script&gt;pwned++&lt;/script&gt; and y and <a href=\"https://a.test/\">z</a></p>" but got "<b>x</b> and <script>pwned++</script> and [y](javascript:void) and [z](https://a.test/)"
  ```
  </details>
- `richtext-attribute/tests/locked.html`: **failed** (14/56 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  html: a locked piece loses event handlers, style, id, name, and class
  assert_equals: expected "<p><img src=\"x.png\"> <del>f</del></p>" but got "<p><img src=\"x.png\" onerror=\"pwned++\" onload=\"pwned++\" style=\"position: fixed\" id=\"a\" name=\"b\" class=\"c\"> <del onclick=\"pwned++\" id=\"d\" class=\"e\">f</del></p>"
  FAIL  html: a locked piece loses an image's javascript: URL, keeping the image
  assert_equals: expected "<p><img alt=\"a\"></p>" but got "<p><img alt=\"a\" src=\"javascript:pwned++\"></p>"
  FAIL  html: a locked piece loses an image's data: URL
  assert_equals: expected "<p><img alt=\"a\"></p>" but got "<p><img alt=\"a\" src=\"data:image/svg+xml,<svg onload=pwned++>\"></p>"
  FAIL  html: a locked piece loses a cite that is not a web URL
  assert_equals: expected "<p><q>a</q></p>" but got "<p><q cite=\"javascript:pwned++\">a</q></p>"
  FAIL  html: a locked piece loses a script inside a locked piece, with its text
  assert_equals: expected "<p><del>ab</del></p>" but got "<p><del>a<script>pwned++</script>b</del></p>"
  FAIL  html: a locked piece loses the content of a video
  assert_equals: expected "<p><video src=\"a.mp4\"></video></p>" but got "<p><video src=\"a.mp4\"><source src=\"b.mp4\">fallback <a href=\"/c\">link</a></video></p>"
  FAIL  html: a locked piece loses a rule's attributes
  assert_equals: expected "<p>a</p><hr><p>b</p>" but got "<p>a</p><hr title=\"t\" class=\"c\"><p>b</p>"
  FAIL  html: a locked piece loses elements that are not locked elements inside a piece, keeping their text
  assert_equals: expected "<p><del>abc</del></p>" but got "<p><del><span style=\"color: red\">a</span><font>b</font><x-y>c</x-y></del></p>"
  FAIL  html: a locked piece loses a locked piece with nothing in it
  assert_equals: expected "<p>ab</p>" but got "<p>a<del></del><u><b></b></u>b</p>"
  FAIL  html: a locked piece loses a rule in a table cell
  assert_equals: expected "<table><thead><tr><th>ab</th></tr></thead></table>" but got "<table><thead><tr><th>a<hr>b</th></tr></thead></table>"
  FAIL  html: a locked piece's attributes are written in alphabetical order
  assert_equals: expected "<p><img alt=\"a\" height=\"2\" src=\"x.png\" title=\"t\" width=\"1\"></p>" but got "<p><img width=\"1\" title=\"t\" src=\"x.png\" height=\"2\" alt=\"a\"></p>"
  FAIL  the default value keeps locked pieces, and they are submitted
  assert_equals: expected "<p>Was <del>$40</del> $30. <img alt=\"Sale\" src=\"/img/tag.png\" width=\"16\"></p><hr><p>Ends <u>Friday</u>.</p>" but got "<p>Was <del>$40</del> $30. <img src=\"/img/tag.png\" alt=\"Sale\" width=\"16\"></p><hr><p>Ends <u onclick=\"pwned++\">Friday</u>.</p>"
  FAIL  richtext-allow without locked: a piece with content becomes its content, and images and rules are removed
  assert_equals: expected "<p>Was $40 $30.</p><p>Ends <strong>Friday</strong>.</p>" but got "<p>Was <del>$40</del> $30. <img src=\"tag.png\" alt=\"Sale\"></p><hr><p>Ends <u><b>Friday</b></u>.</p>"
  FAIL  richtext-allow="locked" keeps locked pieces and no other format
  assert_equals: expected "<p>a <del>b</del></p><hr>" but got "<p><b>a</b> <del>b</del></p><hr>"
  FAIL  taking locked out of richtext-allow removes the locked pieces already there
  assert_equals: expected "<p>a b</p>" but got "<p>a <del>b</del> <img src=\"x.png\"></p><hr>"
  FAIL  visible text of <p>a<img src="x.png">b</p>
  assert_equals: expected "a∩┐╝b" but got "<p>a<img src=\"x.png\">b</p>"
  FAIL  visible text of <p>a</p><hr><p>b</p>
  assert_equals: expected "a\n∩┐╝\nb" but got "<p>a</p><hr><p>b</p>"
  FAIL  visible text of <p>a <del>bcd</del> e</p>
  assert_equals: expected "a bcd e" but got "<p>a <del>bcd</del> e</p>"
  FAIL  visible text of <p><video src="a.mp4"></video><audio src="a.mp3"></audio></p>
  assert_equals: expected "∩┐╝∩┐╝" but got "<p><video src=\"a.mp4\"></video><audio src=\"a.mp3\"></audio></p>"
  FAIL  visible text of <p><img alt="not counted" src="x.png"></p>
  assert_equals: expected "∩┐╝" but got "<p><img alt=\"not counted\" src=\"x.png\"></p>"
  FAIL  markdown: "a ~~b~~ c"
  assert_equals: the same content as HTML expected "<p>a <del>b</del> c</p>" but got "a ~~b~~ c"
  FAIL  markdown: "![A chart](chart.png)"
  assert_equals: the same content as HTML expected "<p><img alt=\"A chart\" src=\"chart.png\"></p>" but got "![A chart](chart.png)"
  FAIL  markdown: "![](x.png)"
  assert_equals: the same content as HTML expected "<p><img alt=\"\" src=\"x.png\"></p>" but got "![](x.png)"
  FAIL  markdown: "![a](x.png \"The title\")"
  assert_equals: the same content as HTML expected "<p><img alt=\"a\" src=\"x.png\" title=\"The title\"></p>" but got "![a](x.png \"The title\")"
  FAIL  markdown: "a <u>very **important**</u> b"
  assert_equals: the same content as HTML expected "<p>a <u>very <strong>important</strong></u> b</p>" but got "a <u>very **important**</u> b"
  FAIL  markdown: "<img src=\"x.png\" width=\"10\" alt=\"a\">"
  assert_equals: the canonical Markdown expected "<img alt=\"a\" src=\"x.png\" width=\"10\">" but got "<img src=\"x.png\" width=\"10\" alt=\"a\">"
  FAIL  markdown: "<del cite=\"/why\">a</del>"
  assert_equals: the same content as HTML expected "<p><del cite=\"/why\">a</del></p>" but got "<del cite=\"/why\">a</del>"
  FAIL  markdown: "H<sub>2</sub>O and x<sup>2</sup>"
  assert_equals: the same content as HTML expected "<p>H<sub>2</sub>O and x<sup>2</sup></p>" but got "H<sub>2</sub>O and x<sup>2</sup>"
  FAIL  markdown: "a\n\n***\n\nb"
  assert_equals: the same content as HTML expected "<p>a</p><hr><p>b</p>" but got "a\n\n***\n\nb"
  FAIL  markdown: "a\n\n---\n\nb"
  assert_equals: the canonical Markdown expected "a\n\n***\n\nb" but got "a\n\n---\n\nb"
  FAIL  markdown: "a\n\n___\n\nb"
  assert_equals: the canonical Markdown expected "a\n\n***\n\nb" but got "a\n\n___\n\nb"
  FAIL  markdown: "- a\n  ***\n- b"
  assert_equals: the same content as HTML expected "<ul><li>a<hr></li><li>b</li></ul>" but got "- a\n  ***\n- b"
  FAIL  markdown: "<img src=\"x.png\" onerror=\"pwned++\"> ![a](javascript:pwned++)"
  assert_equals: the canonical Markdown expected "<img src=\"x.png\"> <img alt=\"a\">" but got "<img src=\"x.png\" onerror=\"pwned++\"> ![a](javascript:pwned++)"
  FAIL  markdown: without locked, strikethrough and raw HTML keep their text, and images and rules are removed
  assert_equals: expected "a b e\n\nf" but got "a ~~b~~ ![c](d.png) <u>e</u>\n\n***\n\nf"
  FAIL  the selection cannot end inside a locked piece
  assert_array_equals: a caret inside selects the piece expected property 0 to be 2 but got 3 (expected array [2, 5] got [3, 3])
  FAIL  an image is one position wide, so script can select and remove it
  assert_equals: the image is selected expected "∩┐╝" but got "p"
  FAIL  setRangeText() inside a locked piece replaces the whole piece
  assert_equals: expected "<p>a X e</p>" but got "<p>X <del>bcd</del> e</p>"
  FAIL  Backspace after a locked piece removes all of it
  assert_equals: the whole piece went, not one character expected "<p>ab</p>" but got "<p>b<del>cd</del></p>"
  FAIL  typing after a locked piece inserts text beside it, not in it
  assert_equals: the text is beside the piece expected "<p><del>cd</del>x</p>" but got "<px><del>cd</del></p>"
  FAIL  a paste keeps text pieces as locked pieces and drops images, video, and audio
  assert_equals: expected "<p>Was <del>$40</del> now <u>$30</u></p>" but got "plain"
  FAIL  an image cut from a field can be pasted back into the same field
  step_wait_func: the image is cut Timed out waiting on condition
  FAIL  a format applies to the text around a locked piece and leaves the piece as it is
  assert_true: expected true got false
  ```
  </details>
- `richtext-attribute/tests/length.html`: **failed** (6/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  html: textLength of "<p>abc</p>" is 3
  assert_equals: expected 3 but got 10
  FAIL  html: textLength of "<p><strong>abc</strong> <em>d</em></p>" is 5
  assert_equals: expected 5 but got 38
  FAIL  html: textLength of "<p>ab</p><p>cd</p>" is 5
  assert_equals: expected 5 but got 18
  FAIL  html: textLength of "<p>a<br>b</p>" is 3
  assert_equals: expected 3 but got 13
  FAIL  html: textLength of "<p><a href=\"https://very-long-address.test/\">link</a></p>" is 4
  assert_equals: expected 4 but got 57
  FAIL  html: textLength of "<ul><li>a</li><li>b</li></ul>" is 3
  assert_equals: expected 3 but got 29
  FAIL  html: textLength of "<h2>ab</h2><p>c</p>" is 4
  assert_equals: expected 4 but got 19
  FAIL  html: textLength of "<ul><li>a <strong>b</strong><ul><li>c</li></ul></li></ul>" is 5
  assert_equals: expected 5 but got 57
  FAIL  html: textLength of "<table><thead><tr><th>a</th><th>b</th></tr></thead></table>" is 3
  assert_equals: expected 3 but got 59
  FAIL  html: textLength of "<pre><code>a\nb</code></pre>" is 3
  assert_equals: expected 3 but got 27
  FAIL  markdown: textLength counts the visible text
  assert_equals: markers and the URL do not count expected 5 but got 44
  FAIL  required: an empty paragraph is empty
  assert_equals: valueMissing expected true but got false
  FAIL  required: a paragraph with only a line break is empty
  assert_equals: valueMissing expected true but got false
  FAIL  required: a table with only empty cells is empty
  assert_equals: valueMissing expected true but got false
  FAIL  required: an empty list item is empty
  assert_equals: valueMissing expected true but got false
  ```
  </details>
- `richtext-attribute/tests/format.html`: **failed** (12/70 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  format("bold", {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("italic", {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("link", {"href":"https://a.test/"}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("link", {"href":"/relative"}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("heading", {"level":1}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("heading", {"level":6}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("list", {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("list", {"ordered":true}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("quote", {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("code", {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format("code", {"block":true}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format() works in a markdown field, and the value is serialized as markdown
  assert_true: expected true got false
  FAIL  beforeinput and input carry the href for insertLink, and null data otherwise
  assert_array_equals: lengths differ, expected array ["https://a.test/", "https://a.test/", null, null] length 4, got [] length 0
  FAIL  format("list", {}) on "<ol><li>hello</li></ol>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true}) on "<ul><li>hello</li></ul>"
  assert_true: expected true got false
  FAIL  format("list", {}) on "<ul><li>hello</li></ul>"
  assert_true: expected true got false
  FAIL  format("heading", {"level":2}) on "<h3>hello</h3>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true,"start":3}) on "<p>hello</p>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true,"start":5}) on "<ol><li>hello</li></ol>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true,"start":1}) on "<ol start=\"5\"><li>hello</li></ol>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true,"start":5}) on "<ol start=\"5\"><li>hello</li></ol>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true}) on "<ol start=\"5\"><li>hello</li></ol>"
  assert_true: expected true got false
  FAIL  format("list", {"ordered":true,"start":2}) on "<ul><li>hello</li></ul>"
  assert_true: expected true got false
  FAIL  format("code", {"block":true}) on "<pre><code>a\nb</code></pre>"
  assert_true: expected true got false
  FAIL  format("code", {"block":true}) on "<p>a</p><p>b</p>"
  assert_true: expected true got false
  FAIL  format("code", {}) on "<p><strong>hello</strong></p>"
  assert_true: expected true got false
  FAIL  format("code", {}) on "<p><code>hello</code></p>"
  assert_true: expected true got false
  FAIL  formats lists the allowed formats that apply, in the spec's order
  assert_array_equals: in this order lengths differ, expected array ["bold", "link", "list", "quote"] length 4, got [] length 0
  FAIL  format("link") with no href removes the links in "<p><a href=\"/x\">hello</a></p>"
  assert_true: returns true expected true got false
  FAIL  format("link") with no href removes the links in "<p><a href=\"/a\">one</a> and <a href=\"/b\"><strong>two</strong></a></p>"
  assert_true: returns true expected true got false
  FAIL  format("link") with no href removes the links in "<ul><li><a href=\"/a\">one</a></li><li>two</li></ul>"
  assert_true: returns true expected true got false
  FAIL  format("link") with no href and a collapsed selection removes the link at the caret
  assert_true: expected true got false
  FAIL  format("indent") on "<ul><li>a</li><li>b</li></ul>"
  assert_true: returns true expected true got false
  FAIL  format("indent") on "<ol><li>a</li><li>b</li></ol>"
  assert_true: returns true expected true got false
  FAIL  format("indent") on "<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>" at 4,5
  assert_true: returns true expected true got false
  FAIL  format("indent") on "<ul><li>a</li><li>b</li><li>c</li></ul>" at 4,5
  assert_true: returns true expected true got false
  FAIL  format("indent") on "<ul><li>a</li></ul>"
  assert_true: returns true expected true got false
  FAIL  format("outdent") on "<ul><li>a<ul><li>b</li><li>c</li></ul></li></ul>"
  assert_true: returns true expected true got false
  FAIL  format("outdent") on "<ul><li>a<ul><li>b</li><li>c</li><li>d</li></ul></li></ul>" at 4,5
  assert_true: returns true expected true got false
  FAIL  format("outdent") on "<ul><li>a<ol><li>b</li></ol></li></ul>" at 2,3
  assert_true: returns true expected true got false
  FAIL  format("outdent") on "<ul><li>a</li></ul>"
  assert_true: returns true expected true got false
  FAIL  format("indent") on "<p>a</p>"
  assert_true: returns true expected true got false
  FAIL  indent and outdent fire formatIndent and formatOutdent, and are not states
  assert_array_equals: lengths differ, expected array ["formatIndent", "formatOutdent"] length 2, got [] length 0
  FAIL  format("table") inserts a table with a header row
  assert_true: expected true got false
  FAIL  format() fires a cancelable beforeinput with the input type, then input
  assert_array_equals: beforeinput first, cancelable, before the change value is undefined, expected array
  FAIL  each format name fires the Input Events input type, and list picks its type from ordered
  assert_array_equals: lengths differ, expected array ["formatItalic", "insertLink", "formatHeading", "insertOrderedList", "insertUnorderedList", "formatQuote", "formatCode", "insertTable"] length 8, got [] length 0
  FAIL  formats names the formats that apply at the selection
  assert_true: bold applies to the selection expected true got false
  FAIL  formatOptions("list") in "<ol><li>hello</li></ol>"
  assert_equals: expected "{\"ordered\":true,\"start\":1}" but got "null"
  FAIL  formatOptions("list") in "<ol start=\"3\"><li>hello</li></ol>"
  assert_equals: expected "{\"ordered\":true,\"start\":3}" but got "null"
  FAIL  formatOptions("list") in "<ul><li>hello</li></ul>"
  assert_equals: expected "{\"ordered\":false}" but got "null"
  FAIL  formatOptions("list") in "<ul><li><ol><li>hello</li></ol></li></ul>"
  assert_equals: expected "{\"ordered\":true,\"start\":1}" but got "null"
  FAIL  formatOptions("heading") in "<h3>hello</h3>"
  assert_equals: expected "{\"level\":3}" but got "null"
  FAIL  formatOptions("link") in "<p><a href=\"/docs#x\">hello</a></p>"
  assert_equals: expected "{\"href\":\"/docs#x\"}" but got "null"
  FAIL  formatOptions("code") in "<p><code>hello</code></p>"
  assert_equals: expected "{\"block\":false}" but got "null"
  FAIL  formatOptions("code") in "<pre><code>hello</code></pre>"
  assert_equals: expected "{\"block\":true}" but got "null"
  FAIL  formatOptions("bold") in "<p><strong>hello</strong></p>"
  assert_equals: expected "{}" but got "null"
  FAIL  formatOptions("quote") in "<blockquote><p>hello</p></blockquote>"
  assert_equals: expected "{}" but got "null"
  FAIL  formatOptions() returns null for a disallowed format
  assert_equals: expected "{}" but got "null"
  ```
  </details>
- `richtext-attribute/tests/form-attributes.html`: **failed** (2/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  html: wrap="hard" adds no newlines to the submitted value
  assert_equals: expected "<p>one two three four five six</p>" but got "<p>one \ntwo \nthree \nfour \nfive \nsix</p>"
  FAIL  markdown: wrap="hard" adds no newlines to the submitted value
  assert_equals: expected "one two three four five six" but got "one two \nthree \nfour \nfive \nsix"
  FAIL  dirname sends the direction for right-to-left text after markup
  assert_equals: expected "rtl" but got "ltr"
  ```
  </details>
- `richtext-attribute/tests/editing.html`: **failed** (6/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  typing fires beforeinput and input on the textarea, and changes the value
  assert_equals: the typed text is in the value expected "<p>hi</p>" but got "hi"
  FAIL  canceling beforeinput stops the user's edit
  assert_equals: the canceled key did nothing expected "<p>ab</p>" but got "ab"
  FAIL  the bold shortcut fires beforeinput formatBold and applies bold
  assert_array_equals: beforeinput formatBold lengths differ, expected array ["formatBold"] length 1, got [] length 0
  FAIL  the shortcut for a disallowed format does nothing
  assert_array_equals: an allowed format still works lengths differ, expected array ["formatItalic"] length 1, got [] length 0
  FAIL  maxlength stops typing at the limit, counted in visible text
  assert_equals: typing stops at maxlength expected "<p>abcde</p>" but got "abcde"
  FAIL  maxlength counts visible text, not markup
  assert_equals: markup does not count expected 4 but got 74
  FAIL  the indent and outdent shortcuts nest and un-nest list items
  assert_equals: Ctrl+] nests the item expected "<ul><li>a<ul><li>b</li></ul></li></ul>" but got "<ul><li>a</li><li>b</li></ul>"
  FAIL  format() is an undo step
  assert_true: expected true got false
  FAIL  format() on a paragraph is an undo step
  assert_true: expected true got false
  FAIL  format() on a heading is an undo step
  assert_true: expected true got false
  FAIL  format() on a quote is an undo step
  assert_true: expected true got false
  FAIL  redo reapplies an undone format
  assert_true: expected true got false
  FAIL  typing is undone
  assert_equals: typed expected "<p>wordab</p>" but got "<p>word</p>ab"
  ```
  </details>
- `richtext-attribute/tests/value.html`: **failed** (25/74 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  ```text
  FAIL  html: setting "<div>a <b>b</b> <i>c</i></div>" reads back as the canonical form
  assert_equals: expected "<p>a <strong>b</strong> <em>c</em></p>" but got "<div>a <b>b</b> <i>c</i></div>"
  FAIL  html: setting "<ol start=\"1\"><li>a</li></ol>" reads back as the canonical form
  assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\"1\"><li>a</li></ol>"
  FAIL  html: setting "<ol start=\"-2\"><li>a</li></ol>" reads back as the canonical form
  assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\"-2\"><li>a</li></ol>"
  FAIL  html: setting "<ol start=\"3x\"><li>a</li></ol>" reads back as the canonical form
  assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\"3x\"><li>a</li></ol>"
  FAIL  html: setting "<ol start=\"1000000000\"><li>a</li></ol>" reads back as the canonical form
  assert_equals: expected "<ol><li>a</li></ol>" but got "<ol start=\"1000000000\"><li>a</li></ol>"
  FAIL  html: setting "<ul start=\"3\"><li>a</li></ul>" reads back as the canonical form
  assert_equals: expected "<ul><li>a</li></ul>" but got "<ul start=\"3\"><li>a</li></ul>"
  FAIL  html: setting "<table><tr><th>a</th><th>b</th></tr><tr><td>1</td><td>2</td></tr></table>" reads back as the canonical form
  assert_equals: expected "<table><thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>" but got "<table><tr><th>a</th><th>b</th></tr><tr><td>1</td><td>2</td></tr></table>"
  FAIL  html: setting "<p>  spaced   out  </p>\n\n<p>next</p>" reads back as the canonical form
  assert_equals: expected "<p>spaced out</p><p>next</p>" but got "<p>  spaced   out  </p>\n\n<p>next</p>"
  FAIL  html: setting "<p></p><p><br></p>" reads back as the canonical form
  assert_equals: expected "" but got "<p></p><p><br></p>"
  FAIL  html: setting "<p>a<br><br></p>" reads back as the canonical form
  assert_equals: expected "<p>a</p>" but got "<p>a<br><br></p>"
  FAIL  html: setting "<p>a&nbsp;&nbsp;b</p>" reads back as the canonical form
  assert_equals: expected "<p>a b</p>" but got "<p>a&nbsp;&nbsp;b</p>"
  FAIL  html: setting "text <b>outside</b> a block" reads back as the canonical form
  assert_equals: expected "<p>text <strong>outside</strong> a block</p>" but got "text <b>outside</b> a block"
  FAIL  html: setting "<blockquote>loose text</blockquote>" reads back as the canonical form
  assert_equals: expected "<blockquote><p>loose text</p></blockquote>" but got "<blockquote>loose text</blockquote>"
  FAIL  html: setting "<p><code>a <b>b</b></code></p>" reads back as the canonical form
  assert_equals: expected "<p><code>a b</code></p>" but got "<p><code>a <b>b</b></code></p>"
  FAIL  html: setting "<pre>a\n\n  b\n</pre>" reads back as the canonical form
  assert_equals: expected "<pre><code>a\n\n  b</code></pre>" but got "<pre>a\n\n  b\n</pre>"
  FAIL  html: setting "<ul><li><p>a</p><p>b</p></li></ul>" reads back as the canonical form
  assert_equals: expected "<ul><li>a<br>b</li></ul>" but got "<ul><li><p>a</p><p>b</p></li></ul>"
  FAIL  html: setting "<ul><li><b>a</b> <i>b</i></li></ul>" reads back as the canonical form
  assert_equals: expected "<ul><li><strong>a</strong> <em>b</em></li></ul>" but got "<ul><li><b>a</b> <i>b</i></li></ul>"
  FAIL  html: setting "<ul><li>a\n  <ul><li>b</li></ul>\n</li></ul>" reads back as the canonical form
  assert_equals: expected "<ul><li>a<ul><li>b</li></ul></li></ul>" but got "<ul><li>a\n  <ul><li>b</li></ul>\n</li></ul>"
  FAIL  html: setting "<ul><li><h2>a</h2></li></ul>" reads back as the canonical form
  assert_equals: expected "<ul><li>a</li></ul>" but got "<ul><li><h2>a</h2></li></ul>"
  FAIL  html: setting "<table><tr><td><ul><li>a</li><li>b</li></ul></td></tr></table>" reads back as the canonical form
  assert_equals: expected "<table><thead><tr><th>a<br>b</th></tr></thead></table>" but got "<table><tr><td><ul><li>a</li><li>b</li></ul></td></tr></table>"
  FAIL  html: setting "<table><tr><td><pre>a\nb</pre></td></tr></table>" reads back as the canonical form
  assert_equals: expected "<table><thead><tr><th>a<br>b</th></tr></thead></table>" but got "<table><tr><td><pre>a\nb</pre></td></tr></table>"
  FAIL  html: setting "<table><tr><th>a</th><th>b</th></tr><tr><td>1</td></tr><tr><td>1</td><td>2</td><td>3</td></tr></table>" reads back as the canonical form
  assert_equals: expected "<table><thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><td>1</td><td></td></tr><tr><td>1</td><td>2</td></tr></tbody></table>" but got "<table><tr><th>a</th><th>b</th></tr><tr><td>1</td></tr><tr><td>1</td><td>2</td><td>3</td></tr></table>"
  FAIL  html: setting "<table><tbody><tr><td>a</td></tr></tbody><tfoot><tr><td>b</td></tr></tfoot></table>" reads back as the canonical form
  assert_equals: expected "<table><thead><tr><th>a</th></tr></thead><tbody><tr><td>b</td></tr></tbody></table>" but got "<table><tbody><tr><td>a</td></tr></tbody><tfoot><tr><td>b</td></tr></tfoot></table>"
  FAIL  html: setting "<table></table><p>a</p>" reads back as the canonical form
  assert_equals: expected "<p>a</p>" but got "<table></table><p>a</p>"
  FAIL  markdown: setting "Hello *it* and __bold__" reads back as the canonical form
  assert_equals: expected "Hello _it_ and **bold**" but got "Hello *it* and __bold__"
  FAIL  markdown: setting "* a\n* b" reads back as the canonical form
  assert_equals: expected "- a\n- b" but got "* a\n* b"
  FAIL  markdown: setting "1) a\n2) b" reads back as the canonical form
  assert_equals: expected "1. a\n2. b" but got "1) a\n2) b"
  FAIL  markdown: setting "Title\n\n\n\nNext" reads back as the canonical form
  assert_equals: expected "Title\n\nNext" but got "Title\n\n\n\nNext"
  FAIL  markdown: setting "a  \nb" reads back as the canonical form
  assert_equals: expected "a\\\nb" but got "a  \nb"
  FAIL  markdown: setting "3. a\n7. b\n1. c" reads back as the canonical form
  assert_equals: expected "3. a\n4. b\n5. c" but got "3. a\n7. b\n1. c"
  FAIL  markdown: setting "`` a`b ``" reads back as the canonical form
  assert_equals: expected "``a`b``" but got "`` a`b ``"
  FAIL  the value is the child text, is submitted with the form, and resets
  assert_equals: a new value is submitted in canonical form expected "changed _it_" but got "changed *it*"
  FAIL  the child text is parsed in the field's format
  assert_equals: the default value is parsed and canonical expected "<p>a <strong>b</strong></p>" but got "<div>a <b>b</b></div>"
  FAIL  html: spaces move out of, and neighbors merge into, "<p><strong>a </strong>b</p>"
  assert_equals: expected "<p><strong>a</strong> b</p>" but got "<p><strong>a </strong>b</p>"
  FAIL  html: spaces move out of, and neighbors merge into, "<p>a<em> b</em></p>"
  assert_equals: expected "<p>a <em>b</em></p>" but got "<p>a<em> b</em></p>"
  FAIL  html: spaces move out of, and neighbors merge into, "<p><a href=\"/x\"> a </a>b</p>"
  assert_equals: expected "<p><a href=\"/x\">a</a> b</p>" but got "<p><a href=\"/x\"> a </a>b</p>"
  FAIL  html: spaces move out of, and neighbors merge into, "<p><em>a</em><em>b</em></p>"
  assert_equals: expected "<p><em>ab</em></p>" but got "<p><em>a</em><em>b</em></p>"
  FAIL  html: spaces move out of, and neighbors merge into, "<p><b>a</b><strong>b</strong></p>"
  assert_equals: expected "<p><strong>ab</strong></p>" but got "<p><b>a</b><strong>b</strong></p>"
  FAIL  markdown: "<p>foo<em>bar</em>baz</p>" is written as "foo*bar*baz" and reads back
  assert_equals: to Markdown expected "foo*bar*baz" but got "<p>foo<em>bar</em>baz</p>"
  FAIL  markdown: "<p><em>a</em> b</p>" is written as "_a_ b" and reads back
  assert_equals: to Markdown expected "_a_ b" but got "<p><em>a</em> b</p>"
  FAIL  markdown: "<p>a<strong>\"b\"</strong>c</p>" is written as "a<strong>\"b\"</strong>c" and reads back
  assert_equals: to Markdown expected "a<strong>\"b\"</strong>c" but got "<p>a<strong>\"b\"</strong>c</p>"
  FAIL  markdown: "<p>a<em>(b)</em></p>" is written as "a<em>(b)</em>" and reads back
  assert_equals: to Markdown expected "a<em>(b)</em>" but got "<p>a<em>(b)</em></p>"
  FAIL  markdown: "<p><strong>\"a\"</strong> b</p>" is written as "**\"a\"** b" and reads back
  assert_equals: to Markdown expected "**\"a\"** b" but got "<p><strong>\"a\"</strong> b</p>"
  FAIL  markdown: "<p>AT&amp;T &amp;copy; &amp;#169;</p>" is written as "AT&T \\&copy; \\&#169;" and reads back
  assert_equals: to Markdown expected "AT&T \\&copy; \\&#169;" but got "<p>AT&amp;T &amp;copy; &amp;#169;</p>"
  FAIL  markdown: "**a **b" reads as GFM does
  assert_equals: expected "<p>**a **b</p>" but got "**a **b"
  FAIL  markdown: "foo_bar_baz" reads as GFM does
  assert_equals: expected "<p>foo_bar_baz</p>" but got "foo_bar_baz"
  FAIL  markdown: "a**\"b\"**c" reads as GFM does
  assert_equals: expected "<p>a**\"b\"**c</p>" but got "a**\"b\"**c"
  FAIL  markdown: "&copy; &#169; &amp;" reads as GFM does
  assert_equals: expected "<p>┬⌐ ┬⌐ &amp;</p>" but got "&copy; &#169; &amp;"
  FAIL  markdown: "<em>a</em> and <span style=\"color: red\">b</span>" reads as GFM does
  assert_equals: expected "<p><em>a</em> and b</p>" but got "<em>a</em> and <span style=\"color: red\">b</span>"
  ```
  </details>
- `wpt_internal/richtext-attribute/paste-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details><summary>4 passed</summary>

- `richtext-attribute/tests/idl.html` (19/19 subtests)
- `richtext-attribute/tests/paste-manual.html` (1/1 subtests)
- `wpt_internal/richtext-attribute/edge-cases.html`
- `wpt_internal/richtext-attribute/idl.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**: No untrusted input is parsed in C++ beyond keyword comparison and space-separated token splitting with existing SpaceSplitString. The lazily created DOMTokenList is a traced Member. No script runs during style or layout, no new IPC, nothing cross-origin. Option range checks compare uint32_t values with no arithmetic. Nothing changes when the feature is off: the IDL members are RuntimeEnabled and the only ParseAttribute branch added forwards to the base class as before.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
