# The `richtext` attribute patch: test results

> **Known issue:** after deleting all the text, newly typed text doesn't appear. Typing over a selection of two or more paragraphs loses what is typed. Emptying a single block moves the caret to a neighboring block. A fix is being tested.

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 114/339 proposal tests; web_tests: 2 tests ran as expected, 10 didn't: New failures: wpt_internal/richtext-attribute/sanitize.html, wpt_internal/richtext-attribute/form-attributes.html, wpt_internal/richtext-attribute/locked.html, wpt_internal/richtext-attribute/value.html, wpt_internal/richtext-attribute/length.html, wpt_internal/richtext-attribute/selection.html, wpt_internal/richtext-attribute/allow.html, wpt_internal/richtext-attribute/format.html, wpt_internal/richtext-attribute/state.html, wpt_internal/richtext-attribute/editing.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/richtext-attribute`.

Ran 2026-12-18 05:36 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.4 minutes.

25 tests: 4 passed, 1 skipped, 20 failed.

### Didn't pass or didn't run

- `richtext-attribute/tests/allow.html`: **failed** (9/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an empty richtext-allow allows no format, only paragraphs and line breaks
  assert_equals: only text expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;/p&gt;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&lt;h3&gt;a&lt;/h3&gt;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&lt;ol&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&lt;blockquote&gt;&lt;p&gt;a&lt;/p&gt;&lt;/blockquote&gt;&lt;p&gt;&lt;code&gt;a&lt;/code&gt;&lt;/p&gt;&lt;pre&gt;&lt;code&gt;b&lt;/code&gt;&lt;/pre&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot;
  FAIL  without the bold token, bold is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt;&lt;/p&gt;&quot;
  FAIL  without the italic token, italic is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;/p&gt;&quot;
  FAIL  without the link token, link is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  without the heading token, heading is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;h3&gt;a&lt;/h3&gt;&quot;
  FAIL  without the list token, list is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&lt;ol&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&quot;
  FAIL  without the quote token, quote is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;blockquote&gt;&lt;p&gt;a&lt;/p&gt;&lt;/blockquote&gt;&quot;
  FAIL  without the code token, code is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;code&gt;a&lt;/code&gt;&lt;/p&gt;&lt;pre&gt;&lt;code&gt;b&lt;/code&gt;&lt;/pre&gt;&quot;
  FAIL  without the table token, table is removed and its visible text is kept
  assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot;
  FAIL  unknown tokens are ignored
  assert_equals: unknown tokens are ignored, and tokens are case sensitive expected &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; &lt;em&gt;b&lt;/em&gt;&lt;/p&gt;&quot;
  FAIL  markdown: richtext-allow limits the formats
  assert_equals: markdown is limited too expected &quot;T\n\n**a** b c\n\nd&quot; but got &quot;# T\n\n**a** _b_ [c](/x)\n\n- d&quot;
  FAIL  format() returns false for a disallowed format, and fires no beforeinput
  assert_equals: an allowed format works expected true but got false</pre>

  </details>
- `wpt_internal/richtext-attribute/format.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 58 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] format(&quot;bold&quot;, {}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;italic&quot;, {}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;link&quot;, {&quot;href&quot;:&quot;https://a.test/&quot;}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;link&quot;, {&quot;href&quot;:&quot;/relative&quot;}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;heading&quot;, {&quot;level&quot;:1}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;heading&quot;, {&quot;level&quot;:6}) formats the selection
    assert_equals: returns true expected true but got false
  [FAIL] format(&quot;list&quot;, {}) formats the selection</pre>

  </details>
- `wpt_internal/richtext-attribute/allow.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an empty richtext-allow allows no format, only paragraphs and line breaks
    assert_equals: only text expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;/p&gt;&lt;p&gt;&lt;a href=\\&quot;/x\\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&lt;h3&gt;a&lt;/h3&gt;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&lt;ol&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&lt;blockquote&gt;&lt;p&gt;a&lt;/p&gt;&lt;/blockquote&gt;&lt;p&gt;&lt;code&gt;a&lt;/code&gt;&lt;/p&gt;&lt;pre&gt;&lt;code&gt;b&lt;/code&gt;&lt;/pre&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot;
  [FAIL] without the bold token, bold is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt;&lt;/p&gt;&quot;
  [FAIL] without the italic token, italic is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;/p&gt;&quot;
  [FAIL] without the link token, link is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\\&quot;/x\\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  [FAIL] without the heading token, heading is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;h3&gt;a&lt;/h3&gt;&quot;
  [FAIL] without the list token, list is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&lt;ol&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&quot;
  [FAIL] without the quote token, quote is removed and its visible text is kept
    assert_equals: the format is removed and its text kept expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;blockquote&gt;&lt;p&gt;a&lt;/p&gt;&lt;/blockquote&gt;&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/selection.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] setSelectionRange() and the offsets count visible text, not the value
    assert_array_equals: the end is clamped to the text length expected property 1 to be 14 but got 44 (expected array [0, 14] got [0, 44])
  [FAIL] html: valueText is the visible text that the offsets count
    assert_equals: the visible text expected &quot;Some bold\\ntext&quot; but got &quot;&lt;p&gt;Some &lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;&quot;
  [FAIL] markdown: valueText is the visible text that the offsets count
    assert_equals: the visible text expected &quot;Some bold\\ntext&quot; but got &quot;Some **bold**\\n\\n- text&quot;
  [FAIL] setting value puts the caret at the end, and focus() keeps the selection
    assert_array_equals: setting value moves the caret to the end expected property 0 to be 5 but got 18 (expected array [5, 5] got [18, 18])
  [FAIL] html: setRangeText(&quot;X&quot;, 6, 8) in &quot;&lt;p&gt;Some &lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot;
    assert_equals: expected &quot;&lt;p&gt;Some &lt;strong&gt;bXd&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot; but got &quot;&lt;p&gt;SomX&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot;
  [FAIL] markdown: setRangeText(&quot;X&quot;, 6, 8) in &quot;Some **bold**\\n\\ntext&quot;
    assert_equals: expected &quot;Some **bXd**\\n\\ntext&quot; but got &quot;Some *Xold**\\n\\ntext&quot;
  [FAIL] html: setRangeText(&quot;X&quot;, 1, 4) in &quot;&lt;p&gt;ab&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot;
    assert_equals: expected &quot;&lt;p&gt;aXd&lt;/p&gt;&quot; but got &quot;&lt;Xb&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/length.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] html: textLength of &quot;&lt;p&gt;abc&lt;/p&gt;&quot; is 3
    assert_equals: expected 3 but got 10
  [FAIL] html: textLength of &quot;&lt;p&gt;&lt;strong&gt;abc&lt;/strong&gt; &lt;em&gt;d&lt;/em&gt;&lt;/p&gt;&quot; is 5
    assert_equals: expected 5 but got 38
  [FAIL] html: textLength of &quot;&lt;p&gt;ab&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot; is 5
    assert_equals: expected 5 but got 18
  [FAIL] html: textLength of &quot;&lt;p&gt;a&lt;br&gt;b&lt;/p&gt;&quot; is 3
    assert_equals: expected 3 but got 13
  [FAIL] html: textLength of &quot;&lt;p&gt;&lt;a href=\\&quot;https://very-long-address.test/\\&quot;&gt;link&lt;/a&gt;&lt;/p&gt;&quot; is 4
    assert_equals: expected 4 but got 57
  [FAIL] html: textLength of &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot; is 3
    assert_equals: expected 3 but got 29
  [FAIL] html: textLength of &quot;&lt;h2&gt;ab&lt;/h2&gt;&lt;p&gt;c&lt;/p&gt;&quot; is 4
    assert_equals: expected 4 but got 19</pre>

  </details>
- `wpt_internal/richtext-attribute/value.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 49 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] html: setting &quot;&lt;div&gt;a &lt;b&gt;b&lt;/b&gt; &lt;i&gt;c&lt;/i&gt;&lt;/div&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; &lt;em&gt;c&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;&lt;div&gt;a &lt;b&gt;b&lt;/b&gt; &lt;i&gt;c&lt;/i&gt;&lt;/div&gt;&quot;
  [FAIL] html: setting &quot;&lt;ol start=\\&quot;1\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\\&quot;1\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  [FAIL] html: setting &quot;&lt;ol start=\\&quot;-2\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\\&quot;-2\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  [FAIL] html: setting &quot;&lt;ol start=\\&quot;3x\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\\&quot;3x\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  [FAIL] html: setting &quot;&lt;ol start=\\&quot;1000000000\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\\&quot;1000000000\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  [FAIL] html: setting &quot;&lt;ul start=\\&quot;3\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
    assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul start=\\&quot;3\\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot;
  [FAIL] html: setting &quot;&lt;table&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot; reads back as the canonical form</pre>

  </details>
- `wpt_internal/richtext-attribute/locked.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 42 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] html: a locked piece loses event handlers, style, id, name, and class
    assert_equals: expected &quot;&lt;p&gt;&lt;img src=\\&quot;x.png\\&quot;&gt; &lt;del&gt;f&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img src=\\&quot;x.png\\&quot; onerror=\\&quot;pwned++\\&quot; onload=\\&quot;pwned++\\&quot; style=\\&quot;position: fixed\\&quot; id=\\&quot;a\\&quot; name=\\&quot;b\\&quot; class=\\&quot;c\\&quot;&gt; &lt;del onclick=\\&quot;pwned++\\&quot; id=\\&quot;d\\&quot; class=\\&quot;e\\&quot;&gt;f&lt;/del&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses an image&#39;s javascript: URL, keeping the image
    assert_equals: expected &quot;&lt;p&gt;&lt;img alt=\\&quot;a\\&quot;&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img alt=\\&quot;a\\&quot; src=\\&quot;javascript:pwned++\\&quot;&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses an image&#39;s data: URL
    assert_equals: expected &quot;&lt;p&gt;&lt;img alt=\\&quot;a\\&quot;&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img alt=\\&quot;a\\&quot; src=\\&quot;data:image/svg+xml,&lt;svg onload=pwned++&gt;\\&quot;&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses a cite that is not a web URL
    assert_equals: expected &quot;&lt;p&gt;&lt;q&gt;a&lt;/q&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;q cite=\\&quot;javascript:pwned++\\&quot;&gt;a&lt;/q&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses a script inside a locked piece, with its text
    assert_equals: expected &quot;&lt;p&gt;&lt;del&gt;ab&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;del&gt;a&lt;script&gt;pwned++&lt;/script&gt;b&lt;/del&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses the content of a video
    assert_equals: expected &quot;&lt;p&gt;&lt;video src=\\&quot;a.mp4\\&quot;&gt;&lt;/video&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;video src=\\&quot;a.mp4\\&quot;&gt;&lt;source src=\\&quot;b.mp4\\&quot;&gt;fallback &lt;a href=\\&quot;/c\\&quot;&gt;link&lt;/a&gt;&lt;/video&gt;&lt;/p&gt;&quot;
  [FAIL] html: a locked piece loses a rule&#39;s attributes</pre>

  </details>
- `wpt_internal/richtext-attribute/form-attributes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] html: wrap=&quot;hard&quot; adds no newlines to the submitted value
    assert_equals: expected &quot;&lt;p&gt;one two three four five six&lt;/p&gt;&quot; but got &quot;&lt;p&gt;on\\ne two \\nthree \\nfour \\nfive \\nsix&lt;/\\np&gt;&quot;
  [FAIL] markdown: wrap=&quot;hard&quot; adds no newlines to the submitted value
    assert_equals: expected &quot;one two three four five six&quot; but got &quot;one \\ntwo \\nthree \\nfour \\nfive \\nsix&quot;
  [FAIL] dirname sends the direction for right-to-left text after markup
    assert_equals: expected &quot;rtl&quot; but got &quot;ltr&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/richtext-attribute/sanitize.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] html: setting value removes an event handler
    assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p onclick=\\&quot;pwned++\\&quot;&gt;a&lt;/p&gt;&quot;
  [FAIL] html: setting value removes an attribute that is not href
    assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p id=\\&quot;x\\&quot; class=\\&quot;y\\&quot; style=\\&quot;color: red\\&quot; title=\\&quot;t\\&quot;&gt;a&lt;/p&gt;&quot;
  [FAIL] html: setting value removes a script, with its text
    assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;script&gt;pwned++&lt;/script&gt;b&lt;/p&gt;&quot;
  [FAIL] html: setting value removes a style element, with its text
    assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;style&gt;p { color: red }&lt;/style&gt;&lt;p&gt;a&lt;/p&gt;&quot;
  [FAIL] html: setting value removes an image&#39;s event handler, keeping the image as a locked piece
    assert_equals: expected &quot;&lt;p&gt;a&lt;img src=\\&quot;x\\&quot;&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;img src=\\&quot;x\\&quot; onerror=\\&quot;pwned++\\&quot;&gt;b&lt;/p&gt;&quot;
  [FAIL] html: setting value removes an image, when locked pieces are not allowed
    assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;img src=\\&quot;x\\&quot; onerror=\\&quot;pwned++\\&quot;&gt;b&lt;/p&gt;&quot;
  [FAIL] html: setting value removes an iframe
    assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;iframe src=\\&quot;about:blank\\&quot;&gt;&lt;/iframe&gt;&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/state.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] changing html to markdown and back converts the content, keeping its formatting
    assert_equals: to markdown expected &quot;## T\\n\\na **b** _c_ [l](/x)\\n\\n- one\\n\\n&gt; q\\n\\n```\\nx\\n```\\n\\n| h |\\n| --- |\\n| i |&quot; but got &quot;&lt;h2&gt;T&lt;/h2&gt;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; &lt;em&gt;c&lt;/em&gt; &lt;a href=\\&quot;/x\\&quot;&gt;l&lt;/a&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;one&lt;/li&gt;&lt;/ul&gt;&lt;blockquote&gt;&lt;p&gt;q&lt;/p&gt;&lt;/blockquote&gt;&lt;pre&gt;&lt;code&gt;x&lt;/code&gt;&lt;/pre&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;h&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;i&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot;
  [FAIL] adding richtext to a plain text field parses its text in the new format
    assert_equals: switching converts, so the formatting stays expected &quot;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; and &lt;em&gt;c&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;a **b** and _c_&quot;
  [FAIL] changing richtext-allow sanitizes the content again
    assert_equals: sanitized again, keeping text expected &quot;&lt;p&gt;T&lt;/p&gt;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; b c&lt;/p&gt;&quot; but got &quot;&lt;h2&gt;T&lt;/h2&gt;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; &lt;em&gt;b&lt;/em&gt; &lt;a href=\\&quot;/x\\&quot;&gt;c&lt;/a&gt;&lt;/p&gt;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/richtext-attribute/editing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] typing fires beforeinput and input on the textarea, and changes the value
    assert_equals: the typed text is in the value expected &quot;&lt;p&gt;hi&lt;/p&gt;&quot; but got &quot;hi&quot;
  [FAIL] canceling beforeinput stops the user&#39;s edit
    assert_equals: the canceled key did nothing expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;ab&quot;
  [FAIL] the bold shortcut fires beforeinput formatBold and applies bold
    assert_array_equals: beforeinput formatBold expected property 0 to be &quot;formatBold&quot; but got &quot;insertText&quot; (expected array [&quot;formatBold&quot;] got [&quot;insertText&quot;])
  [FAIL] the shortcut for a disallowed format does nothing
    assert_array_equals: no beforeinput for a disallowed format lengths differ, expected array [] length 0, got [&quot;insertText&quot;] length 1
  [FAIL] a page restricts a format by canceling its beforeinput
    assert_equals: canceled expected &quot;&lt;p&gt;word&lt;/p&gt;&quot; but got &quot;b&quot;
  [FAIL] maxlength stops typing at the limit, counted in visible text
    assert_equals: typing stops at maxlength expected &quot;&lt;p&gt;abcde&lt;/p&gt;&quot; but got &quot;abcde&quot;
  [FAIL] maxlength counts visible text, not markup
    assert_equals: markup does not count expected 4 but got 74</pre>

  </details>
- `richtext-attribute/tests/state.html`: **failed** (3/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing html to markdown and back converts the content, keeping its formatting
  assert_equals: to markdown expected &quot;## T\n\na **b** _c_ [l](/x)\n\n- one\n\n&gt; q\n\n```\nx\n```\n\n| h |\n| --- |\n| i |&quot; but got &quot;&lt;h2&gt;T&lt;/h2&gt;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; &lt;em&gt;c&lt;/em&gt; &lt;a href=\&quot;/x\&quot;&gt;l&lt;/a&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;one&lt;/li&gt;&lt;/ul&gt;&lt;blockquote&gt;&lt;p&gt;q&lt;/p&gt;&lt;/blockquote&gt;&lt;pre&gt;&lt;code&gt;x&lt;/code&gt;&lt;/pre&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;h&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;i&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot;
  FAIL  adding richtext to a plain text field parses its text in the new format
  assert_equals: switching converts, so the formatting stays expected &quot;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; and &lt;em&gt;c&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;a **b** and _c_&quot;
  FAIL  changing richtext-allow sanitizes the content again
  assert_equals: sanitized again, keeping text expected &quot;&lt;p&gt;T&lt;/p&gt;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; b c&lt;/p&gt;&quot; but got &quot;&lt;h2&gt;T&lt;/h2&gt;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; &lt;em&gt;b&lt;/em&gt; &lt;a href=\&quot;/x\&quot;&gt;c&lt;/a&gt;&lt;/p&gt;&quot;</pre>

  </details>
- `richtext-attribute/tests/selection.html`: **failed** (7/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  setSelectionRange() and the offsets count visible text, not the value
  assert_array_equals: the end is clamped to the text length expected property 1 to be 14 but got 44 (expected array [0, 14] got [0, 44])
  FAIL  html: valueText is the visible text that the offsets count
  assert_equals: the visible text expected &quot;Some bold\ntext&quot; but got &quot;&lt;p&gt;Some &lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  markdown: valueText is the visible text that the offsets count
  assert_equals: the visible text expected &quot;Some bold\ntext&quot; but got &quot;Some **bold**\n\n- text&quot;
  FAIL  setting value puts the caret at the end, and focus() keeps the selection
  assert_array_equals: setting value moves the caret to the end expected property 0 to be 5 but got 18 (expected array [5, 5] got [18, 18])
  FAIL  html: setRangeText(&quot;X&quot;, 6, 8) in &quot;&lt;p&gt;Some &lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;Some &lt;strong&gt;bXd&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot; but got &quot;&lt;p&gt;SomX&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;&lt;p&gt;text&lt;/p&gt;&quot;
  FAIL  markdown: setRangeText(&quot;X&quot;, 6, 8) in &quot;Some **bold**\n\ntext&quot;
  assert_equals: expected &quot;Some **bXd**\n\ntext&quot; but got &quot;Some *Xold**\n\ntext&quot;
  FAIL  html: setRangeText(&quot;X&quot;, 1, 4) in &quot;&lt;p&gt;ab&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;aXd&lt;/p&gt;&quot; but got &quot;&lt;Xb&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot;
  FAIL  html: setRangeText(&quot;X&quot;, 2, 3) in &quot;&lt;p&gt;a&lt;br&gt;b&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;a&lt;br&gt;X&lt;/p&gt;&quot; but got &quot;&lt;pXa&lt;br&gt;b&lt;/p&gt;&quot;
  FAIL  html: setRangeText(&quot;X&quot;, 2, 3) in &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;X&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;uX&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  setRangeText() turns each newline into a line break
  assert_equals: expected &quot;&lt;p&gt;a1&lt;br&gt;2b&lt;/p&gt;&quot; but got &quot;&lt;1\n2p&gt;ab&lt;/p&gt;&quot;
  FAIL  setRangeText() with one argument replaces the selection, as plain text
  assert_equals: expected &quot;&lt;p&gt;a&amp;lt;b&amp;gt;x&amp;lt;/b&amp;gt;b&lt;/p&gt;&quot; but got &quot;&lt;&lt;b&gt;x&lt;/b&gt;p&gt;ab&lt;/p&gt;&quot;</pre>

  </details>
- `richtext-attribute/tests/sanitize.html`: **failed** (10/29 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  html: setting value removes an event handler
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p onclick=\&quot;pwned++\&quot;&gt;a&lt;/p&gt;&quot;
  FAIL  html: setting value removes an attribute that is not href
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p id=\&quot;x\&quot; class=\&quot;y\&quot; style=\&quot;color: red\&quot; title=\&quot;t\&quot;&gt;a&lt;/p&gt;&quot;
  FAIL  html: setting value removes a script, with its text
  assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;script&gt;pwned++&lt;/script&gt;b&lt;/p&gt;&quot;
  FAIL  html: setting value removes a style element, with its text
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;style&gt;p { color: red }&lt;/style&gt;&lt;p&gt;a&lt;/p&gt;&quot;
  FAIL  html: setting value removes an image&#39;s event handler, keeping the image as a locked piece
  assert_equals: expected &quot;&lt;p&gt;a&lt;img src=\&quot;x\&quot;&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;img src=\&quot;x\&quot; onerror=\&quot;pwned++\&quot;&gt;b&lt;/p&gt;&quot;
  FAIL  html: setting value removes an image, when locked pieces are not allowed
  assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;img src=\&quot;x\&quot; onerror=\&quot;pwned++\&quot;&gt;b&lt;/p&gt;&quot;
  FAIL  html: setting value removes an iframe
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;iframe src=\&quot;about:blank\&quot;&gt;&lt;/iframe&gt;&quot;
  FAIL  html: setting value removes form controls
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;input value=\&quot;x\&quot;&gt;&lt;button&gt;b&lt;/button&gt;&lt;select&gt;&lt;option&gt;c&lt;/option&gt;&lt;/select&gt;&quot;
  FAIL  html: setting value removes svg and math
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;svg&gt;&lt;script&gt;pwned++&lt;/script&gt;&lt;/svg&gt;&lt;math&gt;&lt;mi&gt;x&lt;/mi&gt;&lt;/math&gt;&quot;
  FAIL  html: setting value removes unknown elements, keeping their text
  assert_equals: expected &quot;&lt;p&gt;abc&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;custom-element&gt;b&lt;/custom-element&gt;&lt;span style=\&quot;color: red\&quot;&gt;c&lt;/span&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with a javascript: URL, keeping its text
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;javascript:pwned++\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with a mixed case javascript: URL
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;JaVaScRiPt:pwned++\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with a tab in the scheme
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;java&amp;#9;script:pwned++\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with a data: URL
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;data:text/html,x\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with a file: URL
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;file:///etc/passwd\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link with an ftp: URL
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;ftp://a.test/\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  html: setting value removes a link attribute that is not href
  assert_equals: expected &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot; target=\&quot;_blank\&quot; rel=\&quot;opener\&quot; onclick=\&quot;pwned++\&quot;&gt;a&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  the child text, the default value, is sanitized
  assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p onclick=\&quot;pwned++\&quot;&gt;a&lt;script&gt;pwned++&lt;/script&gt;&lt;a href=\&quot;javascript:pwned++\&quot;&gt;b&lt;/a&gt;&lt;/p&gt;&quot;
  FAIL  markdown: raw HTML is sanitized, GFM&#39;s filtered tags such as script stay text, and unsafe link URLs are removed
  assert_equals: expected &quot;&lt;p&gt;&lt;strong&gt;x&lt;/strong&gt; and &amp;lt;script&amp;gt;pwned++&amp;lt;/script&amp;gt; and y and &lt;a href=\&quot;https://a.test/\&quot;&gt;z&lt;/a&gt;&lt;/p&gt;&quot; but got &quot;&lt;b&gt;x&lt;/b&gt; and &lt;script&gt;pwned++&lt;/script&gt; and [y](javascript:void) and [z](https://a.test/)&quot;</pre>

  </details>
- `richtext-attribute/tests/locked.html`: **failed** (14/56 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  html: a locked piece loses event handlers, style, id, name, and class
  assert_equals: expected &quot;&lt;p&gt;&lt;img src=\&quot;x.png\&quot;&gt; &lt;del&gt;f&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img src=\&quot;x.png\&quot; onerror=\&quot;pwned++\&quot; onload=\&quot;pwned++\&quot; style=\&quot;position: fixed\&quot; id=\&quot;a\&quot; name=\&quot;b\&quot; class=\&quot;c\&quot;&gt; &lt;del onclick=\&quot;pwned++\&quot; id=\&quot;d\&quot; class=\&quot;e\&quot;&gt;f&lt;/del&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses an image&#39;s javascript: URL, keeping the image
  assert_equals: expected &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot;&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot; src=\&quot;javascript:pwned++\&quot;&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses an image&#39;s data: URL
  assert_equals: expected &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot;&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot; src=\&quot;data:image/svg+xml,&lt;svg onload=pwned++&gt;\&quot;&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses a cite that is not a web URL
  assert_equals: expected &quot;&lt;p&gt;&lt;q&gt;a&lt;/q&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;q cite=\&quot;javascript:pwned++\&quot;&gt;a&lt;/q&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses a script inside a locked piece, with its text
  assert_equals: expected &quot;&lt;p&gt;&lt;del&gt;ab&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;del&gt;a&lt;script&gt;pwned++&lt;/script&gt;b&lt;/del&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses the content of a video
  assert_equals: expected &quot;&lt;p&gt;&lt;video src=\&quot;a.mp4\&quot;&gt;&lt;/video&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;video src=\&quot;a.mp4\&quot;&gt;&lt;source src=\&quot;b.mp4\&quot;&gt;fallback &lt;a href=\&quot;/c\&quot;&gt;link&lt;/a&gt;&lt;/video&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses a rule&#39;s attributes
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;hr&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;hr title=\&quot;t\&quot; class=\&quot;c\&quot;&gt;&lt;p&gt;b&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses elements that are not locked elements inside a piece, keeping their text
  assert_equals: expected &quot;&lt;p&gt;&lt;del&gt;abc&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;del&gt;&lt;span style=\&quot;color: red\&quot;&gt;a&lt;/span&gt;&lt;font&gt;b&lt;/font&gt;&lt;x-y&gt;c&lt;/x-y&gt;&lt;/del&gt;&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses a locked piece with nothing in it
  assert_equals: expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;del&gt;&lt;/del&gt;&lt;u&gt;&lt;b&gt;&lt;/b&gt;&lt;/u&gt;b&lt;/p&gt;&quot;
  FAIL  html: a locked piece loses a rule in a table cell
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;ab&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;hr&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;/table&gt;&quot;
  FAIL  html: a locked piece&#39;s attributes are written in alphabetical order
  assert_equals: expected &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot; height=\&quot;2\&quot; src=\&quot;x.png\&quot; title=\&quot;t\&quot; width=\&quot;1\&quot;&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;img width=\&quot;1\&quot; title=\&quot;t\&quot; src=\&quot;x.png\&quot; height=\&quot;2\&quot; alt=\&quot;a\&quot;&gt;&lt;/p&gt;&quot;
  FAIL  the default value keeps locked pieces, and they are submitted
  assert_equals: expected &quot;&lt;p&gt;Was &lt;del&gt;$40&lt;/del&gt; $30. &lt;img alt=\&quot;Sale\&quot; src=\&quot;/img/tag.png\&quot; width=\&quot;16\&quot;&gt;&lt;/p&gt;&lt;hr&gt;&lt;p&gt;Ends &lt;u&gt;Friday&lt;/u&gt;.&lt;/p&gt;&quot; but got &quot;&lt;p&gt;Was &lt;del&gt;$40&lt;/del&gt; $30. &lt;img src=\&quot;/img/tag.png\&quot; alt=\&quot;Sale\&quot; width=\&quot;16\&quot;&gt;&lt;/p&gt;&lt;hr&gt;&lt;p&gt;Ends &lt;u onclick=\&quot;pwned++\&quot;&gt;Friday&lt;/u&gt;.&lt;/p&gt;&quot;
  FAIL  richtext-allow without locked: a piece with content becomes its content, and images and rules are removed
  assert_equals: expected &quot;&lt;p&gt;Was $40 $30.&lt;/p&gt;&lt;p&gt;Ends &lt;strong&gt;Friday&lt;/strong&gt;.&lt;/p&gt;&quot; but got &quot;&lt;p&gt;Was &lt;del&gt;$40&lt;/del&gt; $30. &lt;img src=\&quot;tag.png\&quot; alt=\&quot;Sale\&quot;&gt;&lt;/p&gt;&lt;hr&gt;&lt;p&gt;Ends &lt;u&gt;&lt;b&gt;Friday&lt;/b&gt;&lt;/u&gt;.&lt;/p&gt;&quot;
  FAIL  richtext-allow=&quot;locked&quot; keeps locked pieces and no other format
  assert_equals: expected &quot;&lt;p&gt;a &lt;del&gt;b&lt;/del&gt;&lt;/p&gt;&lt;hr&gt;&quot; but got &quot;&lt;p&gt;&lt;b&gt;a&lt;/b&gt; &lt;del&gt;b&lt;/del&gt;&lt;/p&gt;&lt;hr&gt;&quot;
  FAIL  taking locked out of richtext-allow removes the locked pieces already there
  assert_equals: expected &quot;&lt;p&gt;a b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a &lt;del&gt;b&lt;/del&gt; &lt;img src=\&quot;x.png\&quot;&gt;&lt;/p&gt;&lt;hr&gt;&quot;
  FAIL  visible text of &lt;p&gt;a&lt;img src=&quot;x.png&quot;&gt;b&lt;/p&gt;
  assert_equals: expected &quot;a∩┐╝b&quot; but got &quot;&lt;p&gt;a&lt;img src=\&quot;x.png\&quot;&gt;b&lt;/p&gt;&quot;
  FAIL  visible text of &lt;p&gt;a&lt;/p&gt;&lt;hr&gt;&lt;p&gt;b&lt;/p&gt;
  assert_equals: expected &quot;a\n∩┐╝\nb&quot; but got &quot;&lt;p&gt;a&lt;/p&gt;&lt;hr&gt;&lt;p&gt;b&lt;/p&gt;&quot;
  FAIL  visible text of &lt;p&gt;a &lt;del&gt;bcd&lt;/del&gt; e&lt;/p&gt;
  assert_equals: expected &quot;a bcd e&quot; but got &quot;&lt;p&gt;a &lt;del&gt;bcd&lt;/del&gt; e&lt;/p&gt;&quot;
  FAIL  visible text of &lt;p&gt;&lt;video src=&quot;a.mp4&quot;&gt;&lt;/video&gt;&lt;audio src=&quot;a.mp3&quot;&gt;&lt;/audio&gt;&lt;/p&gt;
  assert_equals: expected &quot;∩┐╝∩┐╝&quot; but got &quot;&lt;p&gt;&lt;video src=\&quot;a.mp4\&quot;&gt;&lt;/video&gt;&lt;audio src=\&quot;a.mp3\&quot;&gt;&lt;/audio&gt;&lt;/p&gt;&quot;
  FAIL  visible text of &lt;p&gt;&lt;img alt=&quot;not counted&quot; src=&quot;x.png&quot;&gt;&lt;/p&gt;
  assert_equals: expected &quot;∩┐╝&quot; but got &quot;&lt;p&gt;&lt;img alt=\&quot;not counted\&quot; src=\&quot;x.png\&quot;&gt;&lt;/p&gt;&quot;
  FAIL  markdown: &quot;a ~~b~~ c&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;a &lt;del&gt;b&lt;/del&gt; c&lt;/p&gt;&quot; but got &quot;a ~~b~~ c&quot;
  FAIL  markdown: &quot;![A chart](chart.png)&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;&lt;img alt=\&quot;A chart\&quot; src=\&quot;chart.png\&quot;&gt;&lt;/p&gt;&quot; but got &quot;![A chart](chart.png)&quot;
  FAIL  markdown: &quot;![](x.png)&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;&lt;img alt=\&quot;\&quot; src=\&quot;x.png\&quot;&gt;&lt;/p&gt;&quot; but got &quot;![](x.png)&quot;
  FAIL  markdown: &quot;![a](x.png \&quot;The title\&quot;)&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;&lt;img alt=\&quot;a\&quot; src=\&quot;x.png\&quot; title=\&quot;The title\&quot;&gt;&lt;/p&gt;&quot; but got &quot;![a](x.png \&quot;The title\&quot;)&quot;
  FAIL  markdown: &quot;a &lt;u&gt;very **important**&lt;/u&gt; b&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;a &lt;u&gt;very &lt;strong&gt;important&lt;/strong&gt;&lt;/u&gt; b&lt;/p&gt;&quot; but got &quot;a &lt;u&gt;very **important**&lt;/u&gt; b&quot;
  FAIL  markdown: &quot;&lt;img src=\&quot;x.png\&quot; width=\&quot;10\&quot; alt=\&quot;a\&quot;&gt;&quot;
  assert_equals: the canonical Markdown expected &quot;&lt;img alt=\&quot;a\&quot; src=\&quot;x.png\&quot; width=\&quot;10\&quot;&gt;&quot; but got &quot;&lt;img src=\&quot;x.png\&quot; width=\&quot;10\&quot; alt=\&quot;a\&quot;&gt;&quot;
  FAIL  markdown: &quot;&lt;del cite=\&quot;/why\&quot;&gt;a&lt;/del&gt;&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;&lt;del cite=\&quot;/why\&quot;&gt;a&lt;/del&gt;&lt;/p&gt;&quot; but got &quot;&lt;del cite=\&quot;/why\&quot;&gt;a&lt;/del&gt;&quot;
  FAIL  markdown: &quot;H&lt;sub&gt;2&lt;/sub&gt;O and x&lt;sup&gt;2&lt;/sup&gt;&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;H&lt;sub&gt;2&lt;/sub&gt;O and x&lt;sup&gt;2&lt;/sup&gt;&lt;/p&gt;&quot; but got &quot;H&lt;sub&gt;2&lt;/sub&gt;O and x&lt;sup&gt;2&lt;/sup&gt;&quot;
  FAIL  markdown: &quot;a\n\n***\n\nb&quot;
  assert_equals: the same content as HTML expected &quot;&lt;p&gt;a&lt;/p&gt;&lt;hr&gt;&lt;p&gt;b&lt;/p&gt;&quot; but got &quot;a\n\n***\n\nb&quot;
  FAIL  markdown: &quot;a\n\n---\n\nb&quot;
  assert_equals: the canonical Markdown expected &quot;a\n\n***\n\nb&quot; but got &quot;a\n\n---\n\nb&quot;
  FAIL  markdown: &quot;a\n\n___\n\nb&quot;
  assert_equals: the canonical Markdown expected &quot;a\n\n***\n\nb&quot; but got &quot;a\n\n___\n\nb&quot;
  FAIL  markdown: &quot;- a\n  ***\n- b&quot;
  assert_equals: the same content as HTML expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;hr&gt;&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;- a\n  ***\n- b&quot;
  FAIL  markdown: &quot;&lt;img src=\&quot;x.png\&quot; onerror=\&quot;pwned++\&quot;&gt; ![a](javascript:pwned++)&quot;
  assert_equals: the canonical Markdown expected &quot;&lt;img src=\&quot;x.png\&quot;&gt; &lt;img alt=\&quot;a\&quot;&gt;&quot; but got &quot;&lt;img src=\&quot;x.png\&quot; onerror=\&quot;pwned++\&quot;&gt; ![a](javascript:pwned++)&quot;
  FAIL  markdown: without locked, strikethrough and raw HTML keep their text, and images and rules are removed
  assert_equals: expected &quot;a b e\n\nf&quot; but got &quot;a ~~b~~ ![c](d.png) &lt;u&gt;e&lt;/u&gt;\n\n***\n\nf&quot;
  FAIL  the selection cannot end inside a locked piece
  assert_array_equals: a caret inside selects the piece expected property 0 to be 2 but got 3 (expected array [2, 5] got [3, 3])
  FAIL  an image is one position wide, so script can select and remove it
  assert_equals: the image is selected expected &quot;∩┐╝&quot; but got &quot;p&quot;
  FAIL  setRangeText() inside a locked piece replaces the whole piece
  assert_equals: expected &quot;&lt;p&gt;a X e&lt;/p&gt;&quot; but got &quot;&lt;p&gt;X &lt;del&gt;bcd&lt;/del&gt; e&lt;/p&gt;&quot;
  FAIL  Backspace after a locked piece removes all of it
  assert_equals: the whole piece went, not one character expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;b&lt;del&gt;cd&lt;/del&gt;&lt;/p&gt;&quot;
  FAIL  typing after a locked piece inserts text beside it, not in it
  assert_equals: the text is beside the piece expected &quot;&lt;p&gt;&lt;del&gt;cd&lt;/del&gt;x&lt;/p&gt;&quot; but got &quot;&lt;px&gt;&lt;del&gt;cd&lt;/del&gt;&lt;/p&gt;&quot;
  FAIL  a paste keeps text pieces as locked pieces and drops images, video, and audio
  assert_equals: expected &quot;&lt;p&gt;Was &lt;del&gt;$40&lt;/del&gt; now &lt;u&gt;$30&lt;/u&gt;&lt;/p&gt;&quot; but got &quot;plain&quot;
  FAIL  an image cut from a field can be pasted back into the same field
  step_wait_func: the image is cut Timed out waiting on condition
  FAIL  a format applies to the text around a locked piece and leaves the piece as it is
  assert_true: expected true got false</pre>

  </details>
- `richtext-attribute/tests/length.html`: **failed** (6/21 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  html: textLength of &quot;&lt;p&gt;abc&lt;/p&gt;&quot; is 3
  assert_equals: expected 3 but got 10
  FAIL  html: textLength of &quot;&lt;p&gt;&lt;strong&gt;abc&lt;/strong&gt; &lt;em&gt;d&lt;/em&gt;&lt;/p&gt;&quot; is 5
  assert_equals: expected 5 but got 38
  FAIL  html: textLength of &quot;&lt;p&gt;ab&lt;/p&gt;&lt;p&gt;cd&lt;/p&gt;&quot; is 5
  assert_equals: expected 5 but got 18
  FAIL  html: textLength of &quot;&lt;p&gt;a&lt;br&gt;b&lt;/p&gt;&quot; is 3
  assert_equals: expected 3 but got 13
  FAIL  html: textLength of &quot;&lt;p&gt;&lt;a href=\&quot;https://very-long-address.test/\&quot;&gt;link&lt;/a&gt;&lt;/p&gt;&quot; is 4
  assert_equals: expected 4 but got 57
  FAIL  html: textLength of &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot; is 3
  assert_equals: expected 3 but got 29
  FAIL  html: textLength of &quot;&lt;h2&gt;ab&lt;/h2&gt;&lt;p&gt;c&lt;/p&gt;&quot; is 4
  assert_equals: expected 4 but got 19
  FAIL  html: textLength of &quot;&lt;ul&gt;&lt;li&gt;a &lt;strong&gt;b&lt;/strong&gt;&lt;ul&gt;&lt;li&gt;c&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;&quot; is 5
  assert_equals: expected 5 but got 57
  FAIL  html: textLength of &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;/table&gt;&quot; is 3
  assert_equals: expected 3 but got 59
  FAIL  html: textLength of &quot;&lt;pre&gt;&lt;code&gt;a\nb&lt;/code&gt;&lt;/pre&gt;&quot; is 3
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
  assert_equals: valueMissing expected true but got false</pre>

  </details>
- `richtext-attribute/tests/format.html`: **failed** (12/70 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  format(&quot;bold&quot;, {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;italic&quot;, {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;link&quot;, {&quot;href&quot;:&quot;https://a.test/&quot;}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;link&quot;, {&quot;href&quot;:&quot;/relative&quot;}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;heading&quot;, {&quot;level&quot;:1}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;heading&quot;, {&quot;level&quot;:6}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;list&quot;, {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;quote&quot;, {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;code&quot;, {}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format(&quot;code&quot;, {&quot;block&quot;:true}) formats the selection
  assert_equals: returns true expected true but got false
  FAIL  format() works in a markdown field, and the value is serialized as markdown
  assert_true: expected true got false
  FAIL  beforeinput and input carry the href for insertLink, and null data otherwise
  assert_array_equals: lengths differ, expected array [&quot;https://a.test/&quot;, &quot;https://a.test/&quot;, null, null] length 4, got [] length 0
  FAIL  format(&quot;list&quot;, {}) on &quot;&lt;ol&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true}) on &quot;&lt;ul&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {}) on &quot;&lt;ul&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;heading&quot;, {&quot;level&quot;:2}) on &quot;&lt;h3&gt;hello&lt;/h3&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true,&quot;start&quot;:3}) on &quot;&lt;p&gt;hello&lt;/p&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true,&quot;start&quot;:5}) on &quot;&lt;ol&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true,&quot;start&quot;:1}) on &quot;&lt;ol start=\&quot;5\&quot;&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true,&quot;start&quot;:5}) on &quot;&lt;ol start=\&quot;5\&quot;&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true}) on &quot;&lt;ol start=\&quot;5\&quot;&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;list&quot;, {&quot;ordered&quot;:true,&quot;start&quot;:2}) on &quot;&lt;ul&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;code&quot;, {&quot;block&quot;:true}) on &quot;&lt;pre&gt;&lt;code&gt;a\nb&lt;/code&gt;&lt;/pre&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;code&quot;, {&quot;block&quot;:true}) on &quot;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;code&quot;, {}) on &quot;&lt;p&gt;&lt;strong&gt;hello&lt;/strong&gt;&lt;/p&gt;&quot;
  assert_true: expected true got false
  FAIL  format(&quot;code&quot;, {}) on &quot;&lt;p&gt;&lt;code&gt;hello&lt;/code&gt;&lt;/p&gt;&quot;
  assert_true: expected true got false
  FAIL  formats lists the allowed formats that apply, in the spec&#39;s order
  assert_array_equals: in this order lengths differ, expected array [&quot;bold&quot;, &quot;link&quot;, &quot;list&quot;, &quot;quote&quot;] length 4, got [] length 0
  FAIL  format(&quot;link&quot;) with no href removes the links in &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt;hello&lt;/a&gt;&lt;/p&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;link&quot;) with no href removes the links in &quot;&lt;p&gt;&lt;a href=\&quot;/a\&quot;&gt;one&lt;/a&gt; and &lt;a href=\&quot;/b\&quot;&gt;&lt;strong&gt;two&lt;/strong&gt;&lt;/a&gt;&lt;/p&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;link&quot;) with no href removes the links in &quot;&lt;ul&gt;&lt;li&gt;&lt;a href=\&quot;/a\&quot;&gt;one&lt;/a&gt;&lt;/li&gt;&lt;li&gt;two&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;link&quot;) with no href and a collapsed selection removes the link at the caret
  assert_true: expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;li&gt;c&lt;/li&gt;&lt;/ul&gt;&quot; at 4,5
  assert_true: returns true expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;li&gt;c&lt;/li&gt;&lt;/ul&gt;&quot; at 4,5
  assert_true: returns true expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;outdent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;li&gt;c&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;outdent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;li&gt;c&lt;/li&gt;&lt;li&gt;d&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;&quot; at 4,5
  assert_true: returns true expected true got false
  FAIL  format(&quot;outdent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;ol&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ol&gt;&lt;/li&gt;&lt;/ul&gt;&quot; at 2,3
  assert_true: returns true expected true got false
  FAIL  format(&quot;outdent&quot;) on &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  format(&quot;indent&quot;) on &quot;&lt;p&gt;a&lt;/p&gt;&quot;
  assert_true: returns true expected true got false
  FAIL  indent and outdent fire formatIndent and formatOutdent, and are not states
  assert_array_equals: lengths differ, expected array [&quot;formatIndent&quot;, &quot;formatOutdent&quot;] length 2, got [] length 0
  FAIL  format(&quot;table&quot;) inserts a table with a header row
  assert_true: expected true got false
  FAIL  format() fires a cancelable beforeinput with the input type, then input
  assert_array_equals: beforeinput first, cancelable, before the change value is undefined, expected array
  FAIL  each format name fires the Input Events input type, and list picks its type from ordered
  assert_array_equals: lengths differ, expected array [&quot;formatItalic&quot;, &quot;insertLink&quot;, &quot;formatHeading&quot;, &quot;insertOrderedList&quot;, &quot;insertUnorderedList&quot;, &quot;formatQuote&quot;, &quot;formatCode&quot;, &quot;insertTable&quot;] length 8, got [] length 0
  FAIL  formats names the formats that apply at the selection
  assert_true: bold applies to the selection expected true got false
  FAIL  formatOptions(&quot;list&quot;) in &quot;&lt;ol&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_equals: expected &quot;{\&quot;ordered\&quot;:true,\&quot;start\&quot;:1}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;list&quot;) in &quot;&lt;ol start=\&quot;3\&quot;&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&quot;
  assert_equals: expected &quot;{\&quot;ordered\&quot;:true,\&quot;start\&quot;:3}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;list&quot;) in &quot;&lt;ul&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_equals: expected &quot;{\&quot;ordered\&quot;:false}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;list&quot;) in &quot;&lt;ul&gt;&lt;li&gt;&lt;ol&gt;&lt;li&gt;hello&lt;/li&gt;&lt;/ol&gt;&lt;/li&gt;&lt;/ul&gt;&quot;
  assert_equals: expected &quot;{\&quot;ordered\&quot;:true,\&quot;start\&quot;:1}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;heading&quot;) in &quot;&lt;h3&gt;hello&lt;/h3&gt;&quot;
  assert_equals: expected &quot;{\&quot;level\&quot;:3}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;link&quot;) in &quot;&lt;p&gt;&lt;a href=\&quot;/docs#x\&quot;&gt;hello&lt;/a&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;{\&quot;href\&quot;:\&quot;/docs#x\&quot;}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;code&quot;) in &quot;&lt;p&gt;&lt;code&gt;hello&lt;/code&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;{\&quot;block\&quot;:false}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;code&quot;) in &quot;&lt;pre&gt;&lt;code&gt;hello&lt;/code&gt;&lt;/pre&gt;&quot;
  assert_equals: expected &quot;{\&quot;block\&quot;:true}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;bold&quot;) in &quot;&lt;p&gt;&lt;strong&gt;hello&lt;/strong&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;{}&quot; but got &quot;null&quot;
  FAIL  formatOptions(&quot;quote&quot;) in &quot;&lt;blockquote&gt;&lt;p&gt;hello&lt;/p&gt;&lt;/blockquote&gt;&quot;
  assert_equals: expected &quot;{}&quot; but got &quot;null&quot;
  FAIL  formatOptions() returns null for a disallowed format
  assert_equals: expected &quot;{}&quot; but got &quot;null&quot;</pre>

  </details>
- `richtext-attribute/tests/form-attributes.html`: **failed** (2/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  html: wrap=&quot;hard&quot; adds no newlines to the submitted value
  assert_equals: expected &quot;&lt;p&gt;one two three four five six&lt;/p&gt;&quot; but got &quot;&lt;p&gt;one \ntwo \nthree \nfour \nfive \nsix&lt;/p&gt;&quot;
  FAIL  markdown: wrap=&quot;hard&quot; adds no newlines to the submitted value
  assert_equals: expected &quot;one two three four five six&quot; but got &quot;one two \nthree \nfour \nfive \nsix&quot;
  FAIL  dirname sends the direction for right-to-left text after markup
  assert_equals: expected &quot;rtl&quot; but got &quot;ltr&quot;</pre>

  </details>
- `richtext-attribute/tests/editing.html`: **failed** (6/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  typing fires beforeinput and input on the textarea, and changes the value
  assert_equals: the typed text is in the value expected &quot;&lt;p&gt;hi&lt;/p&gt;&quot; but got &quot;hi&quot;
  FAIL  canceling beforeinput stops the user&#39;s edit
  assert_equals: the canceled key did nothing expected &quot;&lt;p&gt;ab&lt;/p&gt;&quot; but got &quot;ab&quot;
  FAIL  the bold shortcut fires beforeinput formatBold and applies bold
  assert_array_equals: beforeinput formatBold lengths differ, expected array [&quot;formatBold&quot;] length 1, got [] length 0
  FAIL  the shortcut for a disallowed format does nothing
  assert_array_equals: an allowed format still works lengths differ, expected array [&quot;formatItalic&quot;] length 1, got [] length 0
  FAIL  maxlength stops typing at the limit, counted in visible text
  assert_equals: typing stops at maxlength expected &quot;&lt;p&gt;abcde&lt;/p&gt;&quot; but got &quot;abcde&quot;
  FAIL  maxlength counts visible text, not markup
  assert_equals: markup does not count expected 4 but got 74
  FAIL  the indent and outdent shortcuts nest and un-nest list items
  assert_equals: Ctrl+] nests the item expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&quot;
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
  assert_equals: typed expected &quot;&lt;p&gt;wordab&lt;/p&gt;&quot; but got &quot;&lt;p&gt;word&lt;/p&gt;ab&quot;</pre>

  </details>
- `richtext-attribute/tests/value.html`: **failed** (25/74 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  html: setting &quot;&lt;div&gt;a &lt;b&gt;b&lt;/b&gt; &lt;i&gt;c&lt;/i&gt;&lt;/div&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt; &lt;em&gt;c&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;&lt;div&gt;a &lt;b&gt;b&lt;/b&gt; &lt;i&gt;c&lt;/i&gt;&lt;/div&gt;&quot;
  FAIL  html: setting &quot;&lt;ol start=\&quot;1\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\&quot;1\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  FAIL  html: setting &quot;&lt;ol start=\&quot;-2\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\&quot;-2\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  FAIL  html: setting &quot;&lt;ol start=\&quot;3x\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\&quot;3x\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  FAIL  html: setting &quot;&lt;ol start=\&quot;1000000000\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ol&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot; but got &quot;&lt;ol start=\&quot;1000000000\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ol&gt;&quot;
  FAIL  html: setting &quot;&lt;ul start=\&quot;3\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul start=\&quot;3\&quot;&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot;
  FAIL  html: setting &quot;&lt;p&gt;  spaced   out  &lt;/p&gt;\n\n&lt;p&gt;next&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;spaced out&lt;/p&gt;&lt;p&gt;next&lt;/p&gt;&quot; but got &quot;&lt;p&gt;  spaced   out  &lt;/p&gt;\n\n&lt;p&gt;next&lt;/p&gt;&quot;
  FAIL  html: setting &quot;&lt;p&gt;&lt;/p&gt;&lt;p&gt;&lt;br&gt;&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&quot; but got &quot;&lt;p&gt;&lt;/p&gt;&lt;p&gt;&lt;br&gt;&lt;/p&gt;&quot;
  FAIL  html: setting &quot;&lt;p&gt;a&lt;br&gt;&lt;br&gt;&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;br&gt;&lt;br&gt;&lt;/p&gt;&quot;
  FAIL  html: setting &quot;&lt;p&gt;a&amp;nbsp;&amp;nbsp;b&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;a b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&amp;nbsp;&amp;nbsp;b&lt;/p&gt;&quot;
  FAIL  html: setting &quot;text &lt;b&gt;outside&lt;/b&gt; a block&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;text &lt;strong&gt;outside&lt;/strong&gt; a block&lt;/p&gt;&quot; but got &quot;text &lt;b&gt;outside&lt;/b&gt; a block&quot;
  FAIL  html: setting &quot;&lt;blockquote&gt;loose text&lt;/blockquote&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;blockquote&gt;&lt;p&gt;loose text&lt;/p&gt;&lt;/blockquote&gt;&quot; but got &quot;&lt;blockquote&gt;loose text&lt;/blockquote&gt;&quot;
  FAIL  html: setting &quot;&lt;p&gt;&lt;code&gt;a &lt;b&gt;b&lt;/b&gt;&lt;/code&gt;&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;&lt;code&gt;a b&lt;/code&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;code&gt;a &lt;b&gt;b&lt;/b&gt;&lt;/code&gt;&lt;/p&gt;&quot;
  FAIL  html: setting &quot;&lt;pre&gt;a\n\n  b\n&lt;/pre&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;pre&gt;&lt;code&gt;a\n\n  b&lt;/code&gt;&lt;/pre&gt;&quot; but got &quot;&lt;pre&gt;a\n\n  b\n&lt;/pre&gt;&quot;
  FAIL  html: setting &quot;&lt;ul&gt;&lt;li&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;br&gt;b&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;&lt;p&gt;a&lt;/p&gt;&lt;p&gt;b&lt;/p&gt;&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  html: setting &quot;&lt;ul&gt;&lt;li&gt;&lt;b&gt;a&lt;/b&gt; &lt;i&gt;b&lt;/i&gt;&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;&lt;strong&gt;a&lt;/strong&gt; &lt;em&gt;b&lt;/em&gt;&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;&lt;b&gt;a&lt;/b&gt; &lt;i&gt;b&lt;/i&gt;&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  html: setting &quot;&lt;ul&gt;&lt;li&gt;a\n  &lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;\n&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;a\n  &lt;ul&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;\n&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  html: setting &quot;&lt;ul&gt;&lt;li&gt;&lt;h2&gt;a&lt;/h2&gt;&lt;/li&gt;&lt;/ul&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&quot; but got &quot;&lt;ul&gt;&lt;li&gt;&lt;h2&gt;a&lt;/h2&gt;&lt;/li&gt;&lt;/ul&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;tr&gt;&lt;td&gt;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;br&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;tr&gt;&lt;td&gt;&lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;li&gt;b&lt;/li&gt;&lt;/ul&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;tr&gt;&lt;td&gt;&lt;pre&gt;a\nb&lt;/pre&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;br&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;tr&gt;&lt;td&gt;&lt;pre&gt;a\nb&lt;/pre&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;td&gt;3&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;th&gt;b&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;1&lt;/td&gt;&lt;td&gt;2&lt;/td&gt;&lt;td&gt;3&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;a&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;tfoot&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tfoot&gt;&lt;/table&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;a&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;&quot; but got &quot;&lt;table&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;a&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;tfoot&gt;&lt;tr&gt;&lt;td&gt;b&lt;/td&gt;&lt;/tr&gt;&lt;/tfoot&gt;&lt;/table&gt;&quot;
  FAIL  html: setting &quot;&lt;table&gt;&lt;/table&gt;&lt;p&gt;a&lt;/p&gt;&quot; reads back as the canonical form
  assert_equals: expected &quot;&lt;p&gt;a&lt;/p&gt;&quot; but got &quot;&lt;table&gt;&lt;/table&gt;&lt;p&gt;a&lt;/p&gt;&quot;
  FAIL  markdown: setting &quot;Hello *it* and __bold__&quot; reads back as the canonical form
  assert_equals: expected &quot;Hello _it_ and **bold**&quot; but got &quot;Hello *it* and __bold__&quot;
  FAIL  markdown: setting &quot;* a\n* b&quot; reads back as the canonical form
  assert_equals: expected &quot;- a\n- b&quot; but got &quot;* a\n* b&quot;
  FAIL  markdown: setting &quot;1) a\n2) b&quot; reads back as the canonical form
  assert_equals: expected &quot;1. a\n2. b&quot; but got &quot;1) a\n2) b&quot;
  FAIL  markdown: setting &quot;Title\n\n\n\nNext&quot; reads back as the canonical form
  assert_equals: expected &quot;Title\n\nNext&quot; but got &quot;Title\n\n\n\nNext&quot;
  FAIL  markdown: setting &quot;a  \nb&quot; reads back as the canonical form
  assert_equals: expected &quot;a\\\nb&quot; but got &quot;a  \nb&quot;
  FAIL  markdown: setting &quot;3. a\n7. b\n1. c&quot; reads back as the canonical form
  assert_equals: expected &quot;3. a\n4. b\n5. c&quot; but got &quot;3. a\n7. b\n1. c&quot;
  FAIL  markdown: setting &quot;`` a`b ``&quot; reads back as the canonical form
  assert_equals: expected &quot;``a`b``&quot; but got &quot;`` a`b ``&quot;
  FAIL  the value is the child text, is submitted with the form, and resets
  assert_equals: a new value is submitted in canonical form expected &quot;changed _it_&quot; but got &quot;changed *it*&quot;
  FAIL  the child text is parsed in the field&#39;s format
  assert_equals: the default value is parsed and canonical expected &quot;&lt;p&gt;a &lt;strong&gt;b&lt;/strong&gt;&lt;/p&gt;&quot; but got &quot;&lt;div&gt;a &lt;b&gt;b&lt;/b&gt;&lt;/div&gt;&quot;
  FAIL  html: spaces move out of, and neighbors merge into, &quot;&lt;p&gt;&lt;strong&gt;a &lt;/strong&gt;b&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;&lt;strong&gt;a&lt;/strong&gt; b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;strong&gt;a &lt;/strong&gt;b&lt;/p&gt;&quot;
  FAIL  html: spaces move out of, and neighbors merge into, &quot;&lt;p&gt;a&lt;em&gt; b&lt;/em&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;a &lt;em&gt;b&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;a&lt;em&gt; b&lt;/em&gt;&lt;/p&gt;&quot;
  FAIL  html: spaces move out of, and neighbors merge into, &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt; a &lt;/a&gt;b&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt;a&lt;/a&gt; b&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;a href=\&quot;/x\&quot;&gt; a &lt;/a&gt;b&lt;/p&gt;&quot;
  FAIL  html: spaces move out of, and neighbors merge into, &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;em&gt;b&lt;/em&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;&lt;em&gt;ab&lt;/em&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt;&lt;em&gt;b&lt;/em&gt;&lt;/p&gt;&quot;
  FAIL  html: spaces move out of, and neighbors merge into, &quot;&lt;p&gt;&lt;b&gt;a&lt;/b&gt;&lt;strong&gt;b&lt;/strong&gt;&lt;/p&gt;&quot;
  assert_equals: expected &quot;&lt;p&gt;&lt;strong&gt;ab&lt;/strong&gt;&lt;/p&gt;&quot; but got &quot;&lt;p&gt;&lt;b&gt;a&lt;/b&gt;&lt;strong&gt;b&lt;/strong&gt;&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;foo&lt;em&gt;bar&lt;/em&gt;baz&lt;/p&gt;&quot; is written as &quot;foo*bar*baz&quot; and reads back
  assert_equals: to Markdown expected &quot;foo*bar*baz&quot; but got &quot;&lt;p&gt;foo&lt;em&gt;bar&lt;/em&gt;baz&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt; b&lt;/p&gt;&quot; is written as &quot;_a_ b&quot; and reads back
  assert_equals: to Markdown expected &quot;_a_ b&quot; but got &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt; b&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;a&lt;strong&gt;\&quot;b\&quot;&lt;/strong&gt;c&lt;/p&gt;&quot; is written as &quot;a&lt;strong&gt;\&quot;b\&quot;&lt;/strong&gt;c&quot; and reads back
  assert_equals: to Markdown expected &quot;a&lt;strong&gt;\&quot;b\&quot;&lt;/strong&gt;c&quot; but got &quot;&lt;p&gt;a&lt;strong&gt;\&quot;b\&quot;&lt;/strong&gt;c&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;a&lt;em&gt;(b)&lt;/em&gt;&lt;/p&gt;&quot; is written as &quot;a&lt;em&gt;(b)&lt;/em&gt;&quot; and reads back
  assert_equals: to Markdown expected &quot;a&lt;em&gt;(b)&lt;/em&gt;&quot; but got &quot;&lt;p&gt;a&lt;em&gt;(b)&lt;/em&gt;&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;&lt;strong&gt;\&quot;a\&quot;&lt;/strong&gt; b&lt;/p&gt;&quot; is written as &quot;**\&quot;a\&quot;** b&quot; and reads back
  assert_equals: to Markdown expected &quot;**\&quot;a\&quot;** b&quot; but got &quot;&lt;p&gt;&lt;strong&gt;\&quot;a\&quot;&lt;/strong&gt; b&lt;/p&gt;&quot;
  FAIL  markdown: &quot;&lt;p&gt;AT&amp;amp;T &amp;amp;copy; &amp;amp;#169;&lt;/p&gt;&quot; is written as &quot;AT&amp;T \\&amp;copy; \\&amp;#169;&quot; and reads back
  assert_equals: to Markdown expected &quot;AT&amp;T \\&amp;copy; \\&amp;#169;&quot; but got &quot;&lt;p&gt;AT&amp;amp;T &amp;amp;copy; &amp;amp;#169;&lt;/p&gt;&quot;
  FAIL  markdown: &quot;**a **b&quot; reads as GFM does
  assert_equals: expected &quot;&lt;p&gt;**a **b&lt;/p&gt;&quot; but got &quot;**a **b&quot;
  FAIL  markdown: &quot;foo_bar_baz&quot; reads as GFM does
  assert_equals: expected &quot;&lt;p&gt;foo_bar_baz&lt;/p&gt;&quot; but got &quot;foo_bar_baz&quot;
  FAIL  markdown: &quot;a**\&quot;b\&quot;**c&quot; reads as GFM does
  assert_equals: expected &quot;&lt;p&gt;a**\&quot;b\&quot;**c&lt;/p&gt;&quot; but got &quot;a**\&quot;b\&quot;**c&quot;
  FAIL  markdown: &quot;&amp;copy; &amp;#169; &amp;amp;&quot; reads as GFM does
  assert_equals: expected &quot;&lt;p&gt;┬⌐ ┬⌐ &amp;amp;&lt;/p&gt;&quot; but got &quot;&amp;copy; &amp;#169; &amp;amp;&quot;
  FAIL  markdown: &quot;&lt;em&gt;a&lt;/em&gt; and &lt;span style=\&quot;color: red\&quot;&gt;b&lt;/span&gt;&quot; reads as GFM does
  assert_equals: expected &quot;&lt;p&gt;&lt;em&gt;a&lt;/em&gt; and b&lt;/p&gt;&quot; but got &quot;&lt;em&gt;a&lt;/em&gt; and &lt;span style=\&quot;color: red\&quot;&gt;b&lt;/span&gt;&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/paste-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>4 passed</summary>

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

**Passed**: Existing Chromium tests: 140 of 140 ran as expected. With the features off, 30 of 32; the two are the webexposed listing tests. One-off build, 2026-12-25.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-25 17:30 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No untrusted input is parsed in C++ beyond keyword comparison and space-separated token splitting with existing SpaceSplitString.
- The lazily created DOMTokenList is a traced Member.
- No script runs during style or layout, no new IPC, nothing cross-origin.
- Option range checks compare uint32_t values with no arithmetic.
- Nothing changes when the feature is off: the IDL members are RuntimeEnabled and the only ParseAttribute branch added forwards to the base class as before.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `state.html`: "a reset after a change of state parses the default value in the new state's format" starts from `<b>a``</b>` **b**, without a `<p>` around it.
  - Why: In Markdown, a line that begins with `<p>` starts an HTML block, where ** stays plain text, so the old test expected a bold b that Markdown never gives. The new text is an ordinary paragraph. The value still differs before and after the reset, so the test still shows that the reset parses the text again. The expected values are unchanged.
  - Spec: #value: "the content is replaced by the child text, parsed in the field's format and sanitized. A form reset sets the dirty value flag to false and does the same." #serialization: the dialect is GFM, and its section 4.6 defines HTML blocks.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
