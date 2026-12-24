# The Toolbar Element: requirements and tests

The testable requirements in [The Toolbar Element](https://arronei.github.io/HTML-Additions/toolbar-element/spec/), section by section, with the tests that check them.

| Section | Requirement | Tests | Status |
| --- | --- | --- | --- |
| [The element](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#the-toolbar-element) | The interface, and properties that reflect the attributes. | element.html | covered |
|  | No parser change, and no form owner. | element.html: "the parser keeps a legend and a fieldset in the toolbar, which has no form owner" | covered |
| [The legend](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#legend) | The first legend child names the toolbar. | accessibility.html: "the role, and the name from the legend", "aria-label wins over the legend" | covered |
| [Disabling](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#disabled) | Form controls in it are disabled, except in its legend. Links are not. | disabled.html | covered |
|  | `:disabled` and `:enabled`. | disabled.html: ":disabled and :enabled match toolbars" | covered |
| [Orientation](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#orientation) | The attribute sets `flex-direction`. | accessibility.html: "orientation sets flex-direction" | covered |
|  | The axis comes from the layout, and from the attribute when the toolbar is not a flex container. | orientation.html | covered |
| [Groups](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#groups) | Controls in a group are controls of the toolbar. | keyboard.html: "controls in groups and other elements" | covered |
|  | Lines between the groups. | accessibility.html: "groups have lines between them" | covered |
| [The items](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#items) | Which controls are items. | keyboard.html: "disabled and hidden controls, and those with tabindex=-1, are passed over", "controls in a shadow tree"; fields.html: "radio buttons" | covered |
|  | Nested toolbars and open popovers are independent. | keyboard.html: "a toolbar in a toolbar", "an open popover is not part of the toolbar" | covered |
|  | Menu bars and elements with `focusgroup` are independent. | — | gap: depends on other features |
| [The current item](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#current-item) | One tab stop: the item that had focus last. | keyboard.html: "one tab stop, and the arrow keys", "focus from script changes the current item" | covered |
|  | When it goes away, the next one, or the last before it. | keyboard.html: "the focused control becomes disabled", "the last control is removed" | covered |
| [The keys](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#keys) | Forward, back, Home, End, the ends, and modifier keys. | keyboard.html | covered |
|  | Direction, writing mode, and reversed layouts. | orientation.html | covered |
|  | `reading-flow: flex-visual` in a reversed layout. | — | gap |
|  | A canceled `keydown`. | keyboard.html: "a page can cancel the keydown event" | covered |
| [Controls that use the keys](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#used-keys) | Each row of the table. | fields.html | partly: not color controls, media, or nested documents |
| [Leaving a field](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#leaving-a-field) | The neighbors are tab stops while it has focus. | fields.html | covered |
| [Going back to the target](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#target-focus) | Presses leave the focus and the selection, except on fields. | target.html | covered |
|  | Esc. | target.html | covered |
| [What goes in the menu](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#what-fits) | As many as fit, whole groups, and changes of size. | more-menu.html | covered |
|  | Nothing moves in the document. | more-menu.html: "the document does not change" | covered |
| [Opening and closing it](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#using-more) | The keyboard, clicks, Esc, and a click outside. | more-menu.html | covered |
|  | It closes when focus leaves the toolbar. | — | gap |
| [Styling it](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#styling-more) | The pseudo-elements, and `:open`. | — | gap: no browser or polyfill to write the tests against |
|  | The tooltip. | manual, step 3 | manual |
| [Accessibility](https://arronei.github.io/HTML-Additions/toolbar-element/spec/#accessibility) | The role and the name. | accessibility.html | covered |
|  | `aria-orientation`, `aria-controls`, and the More button. | manual, steps 1 to 3 | manual |
