# Filterable Select: requirements and tests

The testable requirements in [Filterable Select](https://arronei.github.io/HTML-Additions/filterable-select/spec/), section by section, with the tests that check them.

| Section | Requirement | Tests | Status |
| --- | --- | --- | --- |
| [The element](https://arronei.github.io/HTML-Additions/filterable-select/spec/#the-selectfilter-element) | The parser keeps it, and the options, in the select. | element.html: "the parser keeps the element and the options in the select" | covered |
| | A select's filter is the first one, as a child or in a div. Others do nothing. | filtering.html: "only the first filter in a select is used", "a filter in a div, after a button" | covered |
| | It is labelable. | element.html: "a label for the filter" | covered |
| [Base appearance](https://arronei.github.io/HTML-Additions/filterable-select/spec/#base-only) | It is in use only with base appearance on the select and the picker. | classic.html | covered |
| | It works in list boxes. | filtering.html: "a list box" | covered |
| [The text](https://arronei.github.io/HTML-Additions/filterable-select/spec/#text) | The value, without newlines, and the selection. | element.html: "the value and the selection" | covered |
| | It is disabled when the select is. | keyboard.html: "a disabled select" | partly: not in a list box |
| | No autofill, and nothing is remembered. | — | gap: no way to test it with WebDriver |
| [Forms](https://arronei.github.io/HTML-Additions/filterable-select/spec/#forms) | It is not submitted, reset, or validated. | element.html: "the filter is not part of the form" | covered |
| [IDL](https://arronei.github.io/HTML-Additions/filterable-select/spec/#idl) | The properties reflect the attributes. | element.html: "the properties that reflect attributes", "matchType is limited to the known values" | covered |
| [Filtering](https://arronei.github.io/HTML-Additions/filterable-select/spec/#filtering) | `matchtype` and `minlength`. | filtering.html: "contains is the default", "starts-with", "an unknown matchtype is contains", "fewer characters than minlength", "as many characters as minlength" | covered |
| | Case and spaces don't matter. The label is compared, and the value isn't. | filtering.html: "case does not matter", "spaces around the text do not matter", "only spaces", "the text that is compared is the option's label" | covered |
| | Groups with no match, and separators, are left out. | filtering.html: "groups and separators" | covered |
| | Changes to the options and the attributes. | filtering.html: "the options, matchtype, and minlength change while the user filters" | covered |
| | An option that is left out stays selected. | filtering.html: "a list box"; multiple.html: "filtering out an option does not deselect it" | covered |
| | `:filtered`. | keyboard.html: ":filtered matches the options that are left out" | covered |
| | It waits for a composition to end. | manual, step 3 | manual |
| [beforefilter](https://arronei.github.io/HTML-Additions/filterable-select/spec/#beforefilter) | The query, canceling, and `minlength`. | events.html: "the beforefilter event has the query", "canceling beforefilter leaves the options to the page", "beforefilter and minlength", "script sets the value" | covered |
| [Opening and closing](https://arronei.github.io/HTML-Additions/filterable-select/spec/#opening) | The filter gets the focus, unless something has `autofocus`. | keyboard.html: "opening the picker focuses the filter", "an autofocus attribute in the picker wins" | covered |
| | Closing empties the filter. | keyboard.html: "Enter picks the first match, and closing the picker empties the filter", "Escape closes the picker" | covered |
| [The highlighted option](https://arronei.github.io/HTML-Additions/filterable-select/spec/#active-option) | Where it is at first, and `:active-option`. | keyboard.html: "with no text, the selected option is highlighted first", ":active-option matches the highlighted option" | covered |
| | It is scrolled into view. | — | gap |
| [Keys](https://arronei.github.io/HTML-Additions/filterable-select/spec/#keyboard) | The arrow keys, Enter, and Esc. | keyboard.html; multiple.html: "Enter chooses and removes options, and keeps the picker open" | covered |
| | A canceled `keydown` does nothing. | — | gap |
| [Typing on the select](https://arronei.github.io/HTML-Additions/filterable-select/spec/#typing) | Text goes to the filter from the closed select and from an option. Space only opens. | keyboard.html: "typing on the closed select opens the picker and filters", "typing on an option goes to the filter", "Space opens the picker with an empty filter" | covered |
| [The clear button](https://arronei.github.io/HTML-Additions/filterable-select/spec/#clearing) | It empties only the filter. | message-and-clear.html: "the clear button empties only the filter" | covered |
| [No matches](https://arronei.github.io/HTML-Additions/filterable-select/spec/#no-matches) | `::no-matches`, and a page's own element. | message-and-clear.html: "::no-matches has text by default", "a page can show an element of its own when nothing matches" | covered |
| [Events](https://arronei.github.io/HTML-Additions/filterable-select/spec/#events) | The filter's events don't reach the select, and it has no `change`. | events.html: "typing fires events at the filter, and a choice at the select", "canceling beforeinput keeps the text as it is", "the events are trusted" | covered |
| [Rendering](https://arronei.github.io/HTML-Additions/filterable-select/spec/#rendering) | The options scroll, and the filter doesn't. | native demo: "The filter stays in view" | manual |
| [Accessibility](https://arronei.github.io/HTML-Additions/filterable-select/spec/#accessibility) | Roles, names, and announcements. | manual, steps 1 and 2 | manual |
