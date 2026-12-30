# The `richtext` attribute patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 1,927/1,927 proposal tests on Chromium 82d80ef58c, in a one-off build together with the range-multiple-v2 patch, not alone. drag.html needs more than the runner's 60 seconds, so it ran with a longer limit. web_tests: 34 of the patch's 40 own test files passed; New failures: wpt_internal/richtext-attribute/drag.html, wpt_internal/richtext-attribute/editing.html, wpt_internal/richtext-attribute/keyboard.html, wpt_internal/richtext-attribute/links.html, wpt_internal/richtext-attribute/typing-markdown.html, wpt_internal/richtext-attribute/typing-beside-blocks.html. These six pass in the full browser. Performance hasn't been run.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/richtext-attribute`.

Ran 2026-12-26 16:20 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

43 tests: 37 passed, 6 failed.

### Didn't pass or didn't run

- `wpt_internal/richtext-attribute/drag.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>- dragging a selection to another place in the field: assert_equals: dragging a selection to another place in the field moves it (#clipboard) exp &quot;‹p›adef‹strong›bc‹/strong›gh‹/p›&quot; but got &quot;‹p›a‹strong›bc‹/strong›defgh‹/p›&quot;
  - dragging an image in the field: Unhandled rejection, &quot;Error: precondition: a click can put the caret at 3&quot;
  - The other 9 have &quot;Error: precondition: a click can put the caret at 2&quot;: dropping formatted text; dropping formats that aren&#39;t allowed; dropping bold and italic that are styles; dropping plain text; contentloss for a drop; canceling insertFromDrop; dropping in a readonly field; html: dropping hostile markup; markdown: dropping hostile markup</pre>

  </details>
- `wpt_internal/richtext-attribute/editing.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>- the bold shortcut fires beforeinput formatBold and applies bold: beforeinput formatBold exp property 0 to be &quot;formatBold&quot; but got &quot;insertText&quot;
  - the shortcut for a disallowed format does nothing: no beforeinput for a disallowed format lengths differ, exp array [] length 0, got [&quot;insertText&quot;] length 1
  - a page restricts a format by canceling its beforeinput: canceled exp &quot;‹p›word‹/p›&quot; but got &quot;‹p›b‹/p›&quot;
  - the indent and outdent shortcuts nest and un-nest list items: Ctrl+] nests the item exp &quot;‹ul›‹li›a‹ul›‹li›b‹/li›‹/ul›‹/li›‹/ul›&quot; but got &quot;‹ul›‹li›a‹/li›‹li›b]‹/li›‹/ul›&quot;
  - format() is an undo step: the format is undone exp &quot;‹p›word‹/p›&quot; but got &quot;‹p›‹strong›z‹/strong›‹/p›&quot;
  - format() on a paragraph is an undo step: the format is undone exp &quot;‹p›word‹/p›&quot; but got &quot;‹h2›z‹/h2›&quot;
  - format() on a heading is an undo step: the format is undone exp &quot;‹h2›word‹/h2›&quot; but got &quot;‹p›z‹/p›&quot;
  - format() on a quote is an undo step: the format is undone exp &quot;‹blockquote›‹p›word‹/p›‹/blockquote›&quot; but got &quot;‹p›z‹/p›&quot;
  - redo reapplies an undone format: undone exp &quot;‹p›word‹/p›&quot; but got &quot;‹h2›z‹/h2›&quot;
  - typing is undone: the typing is undone exp &quot;‹p›word‹/p›&quot; but got &quot;‹p›wordabz‹/p›&quot;
  - setting value clears the undo history: undo has nothing to undo exp &quot;‹p›loaded‹/p›&quot; but got &quot;‹p›loadedz‹/p›&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/keyboard.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>- the indent and outdent shortcuts need list to be allowed: precondition: the shortcut nests an item (#keyboard) exp &quot;‹ul›‹li›a‹ul›‹li›b‹/li›‹/ul›‹/li›‹/ul›&quot; but got &quot;‹ul›‹li›a‹/li›‹li›b‹/li›‹/ul›&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/links.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>all with &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  html: a click on a link places the caret, and a click with Ctrl or Command opens it; markdown: a click on a link places the caret, and a click with Ctrl or Command opens it; a click on a link in a readonly field opens it in a new tab; a tap on a link in a mutable field opens nothing; a click with Shift on a link in a mutable field opens nothing; a click next to a link in a mutable field opens nothing; a click on a link in a disabled field does nothing; a click on a link in a field that is disabled and readonly does nothing; a click on a link in a field in a disabled fieldset does nothing; Enter in a link splits it; script can&#39;t open a link in a mutable field; canceling the click event in a mutable field; a link in a locked piece opens as any other does; a link in a locked block opens as any other does; a relative link is resolved against the document&#39;s base URL</pre>

  </details>
- `wpt_internal/richtext-attribute/typing-markdown.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>- typing Markdown: a number sign and a space make a heading: exp &quot;‹h1›a‹/h1›&quot; but got &quot;‹p›a‹/p›&quot;
  - typing Markdown: three number signs make a level 3 heading: exp &quot;‹h3›a‹/h3›&quot; but got &quot;‹p›a‹/p›&quot;
  - typing Markdown: a number, a period, and a space make an ordered list that starts there: exp &quot;‹ol start=&quot;3&quot;›‹li›a‹/li›‹/ol›&quot; but got &quot;‹p›3 a‹/p›&quot;
  - typing Markdown: nothing happens for a block marker that is not at the start of a paragraph: exp &quot;‹p›a # b‹/p›&quot; but got &quot;‹p›a b‹/p›&quot;
  - typing Markdown only makes allowed formats: bold, heading, and list are not allowed exp &quot;‹p›a **b** # c - d‹/p›&quot; but got &quot;‹p›a **b** c - d‹/p›&quot;
  - undo after typed Markdown restores the typed characters: one undo restores the typed characters exp &quot;‹p›x **a**‹/p›&quot; but got &quot;‹p›x ‹strong›a‹/strong›z‹/p›&quot;
  - undo after a typed block marker: undo restores the marker, then removes the typing: value &quot;‹p›azz‹/p›&quot; not in array [&quot;‹p›#‹/p›&quot;, &quot;‹p›# ‹/p›&quot;, &quot;&quot;]
  - With &quot;the typed markers become the format (#typing-markdown)&quot;:
    - typing &quot;1. a&quot;: exp &quot;‹ol›‹li›a‹/li›‹/ol›&quot; but got &quot;‹p›1 a‹/p›&quot;
    - typing &quot;## a&quot;: exp &quot;‹h2›a‹/h2›&quot; but got &quot;‹p›a‹/p›&quot;
    - typing &quot;#### a&quot;: exp &quot;‹h4›a‹/h4›&quot; but got &quot;‹p›a‹/p›&quot;
    - typing &quot;##### a&quot;: exp &quot;‹h5›a‹/h5›&quot; but got &quot;‹p›a‹/p›&quot;
    - typing &quot;###### a&quot;: exp &quot;‹h6›a‹/h6›&quot; but got &quot;‹p›a‹/p›&quot;
    - typing &quot;[a b](https://a.test/x)&quot;: exp &quot;‹p›‹a href=&quot;https://a.test/x&quot;›a b‹/a›‹/p›&quot; but got &quot;‹p›‹a href=&quot;https://atest/x&quot;›a b‹/a›‹/p›&quot;
    - typing &quot;[a](mailto:a@a.test)&quot;: exp &quot;‹p›‹a href=&quot;mailto:a@a.test&quot;›a‹/a›‹/p›&quot; but got &quot;‹p›‹a href=&quot;mailto:a@atest&quot;›a‹/a›‹/p›&quot;
    - typing &quot;# *a* **b**&quot;: exp &quot;‹h1›‹em›a‹/em› ‹strong›b‹/strong›‹/h1›&quot; but got &quot;‹p›‹em›a‹/em› ‹strong›b‹/strong›‹/p›&quot;
  - With &quot;the first line is formatted, and the second stays as typed: (reason) (#typing-markdown)&quot;, where exp starts with &quot;‹h1›a‹/h1›&quot; and got starts with &quot;‹p›a‹/p›&quot;. The second line is given here where it differs too:
    - typing &quot;####### a&quot; changes nothing: seven number signs (exp &quot;‹p›####### a‹/p›&quot;, got &quot;‹p›a‹/p›&quot;)
    - typing &quot;1234567890. a&quot; changes nothing: ten digits (exp &quot;‹p›1234567890. a‹/p›&quot;, got &quot;‹p›1234567890 a‹/p›&quot;)
    - typing &quot;#a&quot; changes nothing: no space after the marker (exp &quot;‹p›#a‹/p›&quot;, got &quot;‹p›a‹/p›&quot;)
    - typing &quot;1.a&quot; changes nothing: no space after the number (exp &quot;‹p›1.a‹/p›&quot;, got &quot;‹p›1a‹/p›&quot;)
    - Second line right: typing &quot;-- a&quot; changes nothing: two hyphens; typing &quot;****&quot; changes nothing: nothing between the markers; typing &quot;__a__&quot; changes nothing: an underscore next to another; typing &quot;a_b_&quot; changes nothing: an underscore after a letter; typing &quot;1_b_&quot; changes nothing: an underscore after a digit; typing &quot;a*&quot; changes nothing: no opening marker; typing &quot;[a](/b c)&quot; changes nothing: a space in the address; typing &quot;[a](data:b)&quot; changes nothing: an address that a link may not have; typing &quot;[a] (/b)&quot; changes nothing: a space before the address; typing &quot;~~a~~&quot; changes nothing: strikethrough, which is not in the tables
  - typing Markdown: a block marker in a list item: exp &quot;‹ul›‹li›a‹/li›‹li›# b‹/li›‹/ul›&quot; but got &quot;‹ul›‹li›a‹/li›‹li›b‹/li›‹/ul›&quot;
  - typing Markdown: a block marker after a line break: exp &quot;‹p›a‹br›# b‹/p›&quot; but got &quot;‹p›a‹br›b‹/p›&quot;
  - typing &quot;# &quot; fires formatHeading, which can be canceled: the typed character&#39;s own events, then a cancelable beforeinput and an input for the format; got only the beforeinput and input of insertText, without the two formatHeading events
  - typing &quot;2. &quot; fires insertOrderedList, which can be canceled: the same, without the two insertOrderedList events
  - typing &quot;# a&quot; needs heading to be allowed: with heading allowed exp &quot;‹h1›a‹/h1›&quot; but got &quot;‹p›a‹/p›&quot;
  - typing &quot;1. a&quot; needs list to be allowed: with list allowed exp &quot;‹ol›‹li›a‹/li›‹/ol›&quot; but got &quot;‹p›1 a‹/p›&quot;
  - undo after a block marker gives the marker back: precondition: a heading, with the caret in it (#format-method) exp &quot;heading&quot; but got &quot;&quot;
  - the example of typed Markdown: a level 1 heading (#example-typing-markdown) exp &quot;‹h1›News‹/h1›&quot; but got &quot;‹p›News‹/p›&quot;</pre>

  </details>
- `wpt_internal/richtext-attribute/typing-beside-blocks.html`: **failed** (FAIL). Subtests failed in content_shell. The same test passes in the full browser.
  <details><summary>Log excerpt</summary>

  <pre>5 of 237 subtests: dropping text or a heading beside the only figure, and dragging text to a place beside a table.</pre>

  </details>

<details markdown="1"><summary>37 passed</summary>

- `richtext-attribute/tests/accessibility.html` (4/4 subtests)
- `richtext-attribute/tests/allow.html` (27/27 subtests)
- `richtext-attribute/tests/clipboard.https.html` (37/37 subtests)
- `richtext-attribute/tests/csp.html` (5/5 subtests)
- `richtext-attribute/tests/deletion.html` (88/88 subtests)
- `richtext-attribute/tests/drag.html` (13/13 subtests)
- `richtext-attribute/tests/editing.html` (19/19 subtests)
- `richtext-attribute/tests/exec-command.html` (45/45 subtests)
- `richtext-attribute/tests/form-attributes.html` (14/14 subtests)
- `richtext-attribute/tests/form-control.html` (27/27 subtests)
- `richtext-attribute/tests/format-changes.html` (90/90 subtests)
- `richtext-attribute/tests/format.html` (72/72 subtests)
- `richtext-attribute/tests/formats.html` (36/36 subtests)
- `richtext-attribute/tests/idl.html` (31/31 subtests)
- `richtext-attribute/tests/keyboard.html` (45/45 subtests)
- `richtext-attribute/tests/length.html` (36/36 subtests)
- `richtext-attribute/tests/links.html` (23/23 subtests)
- `richtext-attribute/tests/locked-blocks.html` (24/24 subtests)
- `richtext-attribute/tests/locked-editing.html` (38/38 subtests)
- `richtext-attribute/tests/locked.html` (54/54 subtests)
- `richtext-attribute/tests/loss.html` (50/50 subtests)
- `richtext-attribute/tests/markdown-reading.html` (56/56 subtests)
- `richtext-attribute/tests/markdown-writing.html` (97/97 subtests)
- `richtext-attribute/tests/rendering.html` (10/10 subtests)
- `richtext-attribute/tests/sanitize-attacks.html` (62/62 subtests)
- `richtext-attribute/tests/sanitize-elements.html` (97/97 subtests)
- `richtext-attribute/tests/sanitize-urls.html` (56/56 subtests)
- `richtext-attribute/tests/sanitize.html` (29/29 subtests)
- `richtext-attribute/tests/selection.html` (54/54 subtests)
- `richtext-attribute/tests/state.html` (10/10 subtests)
- `richtext-attribute/tests/structure.html` (79/79 subtests)
- `richtext-attribute/tests/style-formats.html` (143/143 subtests)
- `richtext-attribute/tests/typing-after-deletion.html` (38/38 subtests)
- `richtext-attribute/tests/typing-beside-blocks.html` (237/237 subtests)
- `richtext-attribute/tests/typing-markdown.html` (88/88 subtests)
- `richtext-attribute/tests/undo.html` (19/19 subtests)
- `richtext-attribute/tests/value.html` (74/74 subtests)

</details>

## Memory safety

**Passed**: No memory errors under AddressSanitizer: all 37 proposal test files, the patch's own web test files and 3,849 of Chromium's editing and form tests. Leaks weren't covered: in this kind of build, the processes that run the patch's code end without a leak check. The check for a class defined twice was off, because Chromium itself has one here (media::VaapiDmaBufVideoFrameMapper). It ran on the patch alone, in a content_shell with Chromium's debug checks (DCHECKs) on. In that build, 1,925 of 1,927 proposal tests passed (the other 2, in clipboard.https.html, pass in the full browser), the same 6 of the patch's own files fail as under Works, and the same 21 existing tests fail as without the patch. Two debug checks failed, neither from the patch: one in four of Chromium's input-events-get-target-ranges-deleting-in-list-items tests, which fails the same way with the feature off, and Chromium's own font check (last_resort_fallback) as the browser closes.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 04:10 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 58 minutes.
No per-test record: this check ran before the results page existed, or has no tests.

## Regressions

**Passed**: Of 3,849 existing Chromium editing and form tests, 21 fail, with the same failing subtests as without the patch. The 2,642 C++ editing tests pass.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 16:20 UTC on Chromium an unrecorded revision.
No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Independent reviews, security included.
- Two reviews of the last changes found 11 problems, one of them a crash when a script turns richtext off during a drag, and all are fixed.
- A third one, of those fixes, found no crash and no lost text; what it left is in the list of what is not implemented yet.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `state.html`: "a reset after a change of state parses the default value in the new state's format" starts from `<b>a``</b>` **b**, without a `<p>` around it.
  - Why: In Markdown, a line that begins with `<p>` starts an HTML block, where ** stays plain text, so the old test expected a bold b that Markdown never gives. The new text is an ordinary paragraph. The value still differs before and after the reset, so the test still shows that the reset parses the text again. The expected values are unchanged.
  - Spec: #value: "the content is replaced by the child text, parsed in the field's format and sanitized. A form reset sets the dirty value flag to false and does the same." #serialization: the dialect is GFM, and its section 4.6 defines HTML blocks.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
