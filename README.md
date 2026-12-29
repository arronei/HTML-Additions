# <img src="home/logo/logo.svg" alt="" width="64" height="64" align="absmiddle">&nbsp; HTML Additions

<!-- The site's home page is index.html, not this file. Its list is in _data/proposals.yml. Change a proposal in both. -->

Ideas for new HTML features, each with a spec, tests, a polyfill, and a demo. Most also have an experimental
[Chromium patch](daily-patch/), so you can test them out today.

**These are ideas, not finished designs.** Start with a demo, which works in the browser you have. Every proposal is at
[stage 0](process/): no standards group is considering it yet.

[Forms and inputs](#forms-and-inputs) · [Form behavior](#form-behavior) · [Page structure](#page-structure) · [Content and media](#content-and-media) · [Data and templates](#data-and-templates) · [Navigation and interaction](#navigation-and-interaction)

[See them with pictures and search](https://arronei.github.io/HTML-Additions/)

## Forms and inputs

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Rating input](rating-input/) | A row of stars for picking a rating, as an `<input type="rating">`. | [Demo](rating-input/polyfill/demo.html) | [Patch](rating-input/patch/) |
| [Switch element](switch-element/) | A `<switch>` for a setting that is on or off and takes effect at once. | [Demo](switch-element/polyfill/demo.html) | [Patch](switch-element/patch/) |
| [Toggle buttons](toggle-button/) | A `toggle` attribute for buttons that stay pressed, such as Bold or Mute. | [Demo](toggle-button/polyfill/demo.html) | [Patch](toggle-button/patch/) |
| [Range with several thumbs](range-multiple/) ([version 2](range-multiple-v2/)) | A range input with a low and a high thumb, such as for a price filter. | [Demo](range-multiple/polyfill/demo.html) | [Patch](range-multiple/patch/) |
| [Select multiple](select-multiple/) | Chips, a remove button and a "+2" count inside a customizable select. | [Demo](select-multiple/polyfill/demo.html) | [Patch](select-multiple/patch/) |
| [Filterable select](filterable-select/) | A text field in a select's picker that leaves out the options that don't match. | [Demo](filterable-select/polyfill/demo.html) | [Patch](filterable-select/patch/) |
| [Clearable attribute](clearable-attribute/) | A clear button for text fields, dates, files and selects. | [Demo](clearable-attribute/polyfill/demo.html) | [Patch](clearable-attribute/patch/) |
| [Reveal attribute](reveal-attribute/) | A browser button that shows and hides a password. | [Demo](reveal-attribute/polyfill/demo.html) | [Patch](reveal-attribute/patch/) |
| [Richtext attribute](richtext-attribute/) | A `<textarea>` for rich text that submits HTML or Markdown. | [Demo](richtext-attribute/polyfill/demo.html) | [Patch](richtext-attribute/patch/) |
| [Linked form controls](linked-form-controls/) | Several inputs that act as one field, such as a phone number or a one-time code. | [Demo](linked-form-controls/polyfill/demo.html) | [Patch](linked-form-controls/patch/) |
| [Collector element](collector-element/) | Combines the inputs inside it into one value and validates it as a whole. | [Demo](collector-element/polyfill/demo.html) | [Patch](collector-element/patch/) |

## Form behavior

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Autosave attribute](autosave-attribute/) | Keeps a draft of a form through a reload, a crash or a closed tab. | [Demo](autosave-attribute/polyfill/demo.html) | [Patch](autosave-attribute/patch/) |
| [Confirm attribute](confirm-attribute/) | Asks the user to confirm before a button or link does its work. | [Demo](confirm-attribute/polyfill/demo.html) | [Patch](confirm-attribute/patch/) |
| [Pending forms](pending-forms/) | Stops a double click from submitting twice, and styles a form while it sends. | [Demo](pending-forms/polyfill/demo.html) | [Patch](pending-forms/patch/) |
| [Fielderror element](fielderror-element/) | Shows a field's validation message in the page, next to the field. | [Demo](fielderror-element/polyfill/demo.html) | [Patch](fielderror-element/patch/) |
| [Matchvalue attribute](matchvalue-attribute/) | Makes a "confirm password" field match the first one. | [Demo](matchvalue-attribute/polyfill/demo.html) | [Patch](matchvalue-attribute/patch/) |
| [Enabledby attribute](enabledby-attribute/) | Hides and disables fields until the control they depend on is on. | [Demo](enabledby-attribute/polyfill/demo.html) | [Patch](enabledby-attribute/patch/) |
| [Relation attribute](relation-attribute/) | Parent checkboxes that check a whole group, and checkboxes that change together. | [Demo](relation-attribute/polyfill/demo.html) | [Patch](relation-attribute/patch/) |
| [Formatter attribute](formatter-attribute/) | Applies a template to a control's value when the form is submitted. | [Demo](formatter-attribute/polyfill/demo.html) | [Patch](formatter-attribute/patch/) |
| [JSON form submission](json-enctype/) | Submits a form as a JSON object. | [Demo](json-enctype/polyfill/demo.html) | [Patch](json-enctype/patch/) |

## Page structure

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Tabs element](tabs-element/) ([version 2](tabs-element-v2/)) | Tabbed panels with the roles and arrow keys built in. | [Demo](tabs-element/polyfill/demo.html) | [Patch](tabs-element/patch/) |
| [Tree element](tree-element/) ([selection](tree-selection/)) | Tree views such as file explorers and nested navigation. | [Demo](tree-element/polyfill/demo.html) | [Patch](tree-element/patch/) |
| [Openable attribute](openable-attribute/) | Opens and closes any element in place, such as extra table rows, with a button anywhere on the page. | [Demo](openable-attribute/polyfill/demo.html) | [Patch](openable-attribute/patch/) |
| [Toolbar element](toolbar-element/) | A `<toolbar>` with one tab stop, arrow keys, groups and a "More" menu. | [Demo](toolbar-element/polyfill/demo.html) | [Patch](toolbar-element/patch/) |
| [Toasts](toasts/) | Short messages that stack, are announced, and go away by themselves. | [Demo](toasts/polyfill/demo.html) | [Patch](toasts/patch/) |
| [Note element](note-element/) ([presentations](note-presentations/)) | Footnotes written where they apply, and numbered by the browser. | [Demo](note-element/polyfill/demo.html) | [Patch](note-element/patch/) |
| [Visually hidden content](hidden-visually/) | Hides text from sight but keeps it for screen readers. | [Demo](hidden-visually/polyfill/demo.html) | [Patch](hidden-visually/patch/) |

## Content and media

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Chart element](chart-element/) | Draws a pie, line, bar or area chart from `<data>` elements. | [Demo](chart-element/polyfill/demo.html) | [Patch](chart-element/patch/) |
| [Highlight attribute](highlight-attribute/) | Syntax highlighting for `<code>`, with no script library. | [Demo](highlight-attribute/polyfill/demo.html) | [Patch](highlight-attribute/patch/) |
| [Line numbers and marked lines](line-numbers/) | Numbers the lines of a code block and tints the ones you mark. | [Demo](line-numbers/polyfill/demo.html) | [Patch](line-numbers/patch/) |
| [Image placeholders](image-placeholder-attribute/) | A color, tiny preview or spinner until an image loads. | [Demo](image-placeholder-attribute/polyfill/demo.html) | [Patch](image-placeholder-attribute/patch/) |
| [Click-to-load iframes](iframe-poster/) | Shows a poster and loads nothing until the user clicks. | [Demo](iframe-poster/polyfill/demo.html) | [Patch](iframe-poster/patch/) |

## Data and templates

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Include element](include-element/) | Puts a fragment of HTML from another file into the page. | [Demo](include-element/polyfill/demo.html) | [Patch](include-element/patch/) |
| [JSON templates](json-templates/) | Fills a `<template>` from JSON data, once per item. | [Demo](json-templates/polyfill/demo.html) | [Patch](json-templates/patch/) |
| [Format attribute](format-attribute/) | Shows a value as a currency, unit, date or relative time. | [Demo](format-attribute/polyfill/demo.html) | [Patch](format-attribute/patch/) |

## Navigation and interaction

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Autocurrent attribute](autocurrent-attribute/) | Marks the links in a menu that point at the current page. | [Demo](autocurrent-attribute/polyfill/demo.html) | [Patch](autocurrent-attribute/patch/) |
| [Link delegation](link-delegation/) | Makes a whole card or table row clickable through one link or button. | [Demo](link-delegation/polyfill/demo.html) | [Patch](link-delegation/patch/) |
| [More built-in commands](builtin-commands/) | Buttons that copy, share, print, go fullscreen or play media without script. | [Demo](builtin-commands/polyfill/demo.html) | [Patch](builtin-commands/patch/) |
| [Scrollsync attribute](scrollsync-attribute/) | Panes that scroll together, like a side-by-side diff. | [Demo](scrollsync-attribute/polyfill/demo.html) | [Patch](scrollsync-attribute/patch/) |

## Archived proposals

Ideas that are no longer worked on, and why each one stopped, are in the
[archive](https://arronei.github.io/HTML-Additions/archive/).

## Patches are provided as is

The patches are experiments, written and updated by [Web Platform Incubator](https://arronei.github.io/web-platform-incubator/).
**They come with no guarantee that they build, work correctly, or are secure.** Some are published before they have been
built or tested, and some are behind the current spec. Each patch's page says where it stands, and "last verified" only
means it was tested on the Chromium revision shown, not that it is free of bugs. Use them in a separate test build, not
in the browser you rely on or in a product.

If a patch breaks, that is useful to know too: please [open an issue](https://github.com/arronei/HTML-Additions/issues).

[Daily patches](daily-patch/) says how the patches are made and how to build one.

## Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. [Tests](tests/) lists them
and says how to run them. To build the specs, see [Building the specs](tools/#building-the-specs).

## About these proposals

> These proposals are general ideas and musings from many years of working on the web platform and its browsers. In that
> time I have seen features shipped with poor or inadequate decisions, and some areas of the platform that never got the
> love or growth I think they deserve. My ideas may fall short too: they may have compatibility problems, or raise
> security, privacy, accessibility, or other concerns I have not thought of. They are here to start or continue a
> conversation about making the web better for users and developers alike. Please treat the specs, polyfills, demos,
> tests, and patches as exploratory work, the beginning of a future design. I hope some of them spark the right
> conversations and the right implementations in the future.

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [HTML Additions](https://github.com/arronei/HTML-Additions) by Arron Eicholz

Building one of these ideas from scratch isn't covered by the license, but a mention would still be appreciated.

Other people's work keeps its own license: Chromium's code in the patches, and the
[test files copied from web-platform-tests](resources/). Earlier versions of this repository keep the license they had.
