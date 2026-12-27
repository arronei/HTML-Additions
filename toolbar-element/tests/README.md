# Toolbar element: tests

Conformance tests for the [Toolbar Element spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how.

| Test | What it checks |
| --- | --- |
| [element.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/element.html) | The interface, its properties, and what the parser does. |
| [items.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/items.html) | Which controls the arrow keys go to, and in what order. |
| [current-item.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/current-item.html) | Which control the Tab key goes to, as the page changes. |
| [disabled.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/disabled.html) | `disabled` on the toolbar, and its legend. |
| [keyboard.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/keyboard.html) | The one tab stop, the arrow keys, Home and End, which controls count, and what happens when one goes away. |
| [orientation.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/orientation.html) | Which arrow keys work, from the attribute, the layout, the direction, and the writing mode. |
| [fields.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/fields.html) | Text fields, selects, radio buttons, and other controls that use the arrow keys. |
| [more-fields.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/more-fields.html) | More controls: dates, colors, files, lists, media, and nested documents. |
| [more-menu.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/more-menu.html) | `overflow="menu"`: what goes in the menu, and opening, using, and closing it. |
| [more-menu-several.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/more-menu-several.html) | More menus: several toolbars on a page, `content: normal`, `flex-shrink`, and `content-visibility`. |
| [target.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/target.html) | `for`: clicks that leave the focus and the selection, and Esc. |
| [accessibility.html](https://github.com/arronei/HTML-Additions/blob/main/toolbar-element/tests/accessibility.html) | The role, the name, and the default style. |

[REQUIREMENTS.md](REQUIREMENTS.md) lists the requirements of the spec, with the tests that check them.

[manual/assistive-technology-manual.html](manual/assistive-technology-manual.html) is for a person: screen readers, the accessibility tree, and the tooltip. The
[native demo](../demo/) (no polyfill) and the [polyfill demo](../polyfill/demo.html) show the behavior live.

## What was run against what

No browser implements the spec. In Chrome 159, none of the 200 subtests passes without the polyfill, so
[baseline-passes.json](baseline-passes.json) is empty, and 184 pass with it. [The polyfill's page](../polyfill/#where-the-polyfill-differs-from-the-spec) says why
the other 16 fail. No one has run the manual test yet.
